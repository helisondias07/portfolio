#!/usr/bin/env node
/**
 * Local HTTP + Chrome checks via puppeteer-core (devDependency).
 * Needs a system Chrome: CHROME_PATH or /usr/bin/google-chrome.
 * CI does not run this script.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { createConnection, createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import puppeteer from "puppeteer-core";

const CHROME =
  process.env.CHROME_PATH ||
  [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].find((p) => existsSync(p));

function portOpen(port) {
  return new Promise((resolve) => {
    const sock = createConnection({ port, host: "127.0.0.1" }, () => {
      sock.end();
      resolve(true);
    });
    sock.on("error", () => resolve(false));
  });
}

function allocatePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      server.close((err) => (err ? reject(err) : resolve(port)));
    });
    server.on("error", reject);
  });
}

function waitPort(port, ms = 20000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = () => {
      const sock = createConnection({ port, host: "127.0.0.1" }, () => {
        sock.end();
        resolve();
      });
      sock.on("error", () => {
        if (Date.now() - start > ms) reject(new Error(`port ${port} not ready`));
        else setTimeout(tryOnce, 250);
      });
    };
    tryOnce();
  });
}

async function http(path) {
  const res = await fetch(`${ORIGIN}${path}`, { redirect: "manual" });
  const text = await res.text();
  return { status: res.status, text, location: res.headers.get("location") };
}

function hitAt(page, x, y) {
  return page.evaluate((px, py) => {
    const el = document.elementFromPoint(px, py);
    if (!el) return { tag: null, id: null, className: null, pix: false, siteNav: false };
    return {
      tag: el.tagName,
      id: el.id,
      className: String(el.className),
      pix: Boolean(el.closest("#pix")),
      siteNav: Boolean(el.closest("nav.site")),
      href: el.closest("a")?.getAttribute("href") ?? null,
    };
  }, x, y);
}

if (!CHROME) {
  console.error("e2e: Chrome not found. Set CHROME_PATH or install google-chrome.");
  process.exit(1);
}

let PORT;
if (process.env.E2E_PORT) {
  PORT = Number(process.env.E2E_PORT);
  if (!Number.isInteger(PORT) || PORT <= 0) {
    console.error(`e2e: invalid E2E_PORT=${process.env.E2E_PORT}`);
    process.exit(1);
  }
  if (await portOpen(PORT)) {
    console.error(`e2e: port ${PORT} is already in use by another process`);
    process.exit(1);
  }
} else {
  PORT = await allocatePort();
}

const ORIGIN = `http://127.0.0.1:${PORT}`;

const nextCli = join(process.cwd(), "node_modules/next/dist/bin/next");
const server = spawn(process.execPath, [nextCli, "start", "-H", "127.0.0.1", "-p", String(PORT)], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, PORT: String(PORT) },
});
let stderr = "";
server.stderr.on("data", (chunk) => {
  stderr += chunk.toString();
});

let failed = 0;
try {
  await waitPort(PORT);
  if (/EADDRINUSE/.test(stderr)) throw new Error(`port ${PORT} in use\n${stderr}`);
  const home = await http("/");
  assert.equal(home.status, 200, "home 200");
  assert.match(home.text, /id="projetos"/);
  assert.match(home.text, /class="site"/);
  assert.match(home.text, /Helison Dias/);
  assert.match(home.text, /<title>Helison Dias — AI Engineer · Full Stack Engineer<\/title>/);
  assert.match(home.text, /AI Engineer · Full Stack Engineer/);
  assert.match(home.text, /AI Engineer · Engenheiro Full Stack/);
  assert.match(home.text, /The public demo uses fictional data and pre-generated answers, with no LLM/);
  assert.match(home.text, /A demo pública usa dados fictícios e respostas pré-geradas, sem LLM/);
  assert.match(home.text, /No public demo/);
  assert.match(home.text, /Sem demo pública/);
  assert.doesNotMatch(home.text, /75%|15\/20/);
  assert.match(home.text, /Bom Jardim, RJ/);
  assert.match(home.text, /Hands-on experience with multi-agent systems, RAG, LangGraph/);
  for (const path of ["/cv/helison-dias-cv.pdf", "/cv/curriculo-helison-dias-cv.pdf"]) {
    const response = await fetch(`${ORIGIN}${path}`);
    assert.equal(response.status, 200, `${path} download`);
    assert.match(response.headers.get("content-type") || "", /application\/pdf/);
  }
  assert.doesNotMatch(home.text, /Nova Friburgo/);
  if (/EADDRINUSE/.test(stderr)) throw new Error("stale next start");
  assert.doesNotMatch(home.text, /id="pix"/);
  assert.doesNotMatch(home.text, /Opções de layout|Layout options \(preview\)/);
  const featured = ["ShopMind", "Raiz Insights", "Supfy"];
  const featuredOffsets = featured.map((name) => home.text.indexOf(name));
  assert.ok(featuredOffsets.every((offset) => offset >= 0), "featured projects are present in the home response");
  assert.ok(featuredOffsets[0] < featuredOffsets[1] && featuredOffsets[1] < featuredOffsets[2], "featured project order");
  for (const secondary of ["OasisEco", "HELIOS", "CalcSeller BR"]) assert.match(home.text, new RegExp(secondary));
  assert.doesNotMatch(home.text, /HotRio/i);
  assert.match(home.text, /https:\/\/shopmind-agent\.vercel\.app/);
  assert.match(home.text, /https:\/\/github\.com\/helisondias07\/shopmind-agent/);
  assert.match(home.text, /https:\/\/portfolio-painel-ia\.vercel\.app/);
  assert.match(home.text, /https:\/\/github\.com\/helisondias07\/portfolio-painel-ia/);
  assert.match(home.text, /https:\/\/supfy-mvp\.vercel\.app/);
  assert.match(home.text, /github\.com\/helisondias07\/supfy-mvp/);
  assert.doesNotMatch(home.text, /Caderno de Talhão|Counter-Strike|Fazenda/i);
  assert.doesNotMatch(home.text, /oasis-bot|Méliuz|Meliuz/i);
  assert.doesNotMatch(home.text, /127\.0\.0\.1:4721|OPENAI_API_KEY/);

  const emporio = await http("/projetos/emporio");
  assert.equal(emporio.status, 200, "emporio case");
  assert.match(emporio.text, /Problema/);
  assert.match(emporio.text, /30 testes/);
  assert.doesNotMatch(emporio.text, /127\.0\.0\.1:4721|OPENAI_API_KEY|python main\.py/);

  const webcine = await http("/projetos/webcine");
  assert.equal(webcine.status, 200, "webcine case");
  assert.match(webcine.text, /webcinetv.com.br/);

  const store = await http("/projetos/fiturban");
  assert.equal(store.status, 200, "storefront case");

  for (const id of ["brag", "critica", "loop", "benchmark", "timesheet"]) {
    const res = await http(`/projetos/${id}`);
    assert.equal(res.status, 200, `${id} case`);
    assert.match(res.text, /Limitações/);
    assert.match(res.text, /github.com\/helisondias07/);
    assert.match(res.text, /vercel\.app/);
    assert.match(res.text, /Demo ao vivo|Live demo/);
  }
  const brag = await http("/projetos/brag");
  assert.match(brag.text, /joaoraul\.dev\/writing\/automated-brag-document/);
  assert.match(brag.text, /localStorage/);
  const timesheet = await http("/projetos/timesheet");
  assert.match(timesheet.text, /Não inventa horas/);
  assert.match(timesheet.text, /joaoraul\.dev\/writing\/timesheet-auto-filler/);

  for (const id of ["fazenda", "cs", "hotrio"]) {
    const res = await http(`/projetos/${id}`);
    assert.equal(res.status, 404, `${id} must 404, got ${res.status}`);
  }

  const gallery = await http("/projetos");
  assert.ok(gallery.status >= 300 && gallery.status < 400, `projetos index should redirect, got ${gallery.status}`);
  assert.match(gallery.location ?? "", /#projetos/);
  assert.doesNotMatch(gallery.text, /Opções de layout|layout=a/);
  for (const layout of ["a", "b", "c", "d", "e"]) {
    const res = await http(`/projetos?layout=${layout}`);
    assert.ok(res.status >= 300 && res.status < 400, `layout ${layout} should redirect, got ${res.status}`);
    assert.doesNotMatch(res.text, /Opções de layout|Editorial|Bento/);
  }

  const sitemap = await http("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.text, /\/projetos\/emporio/);
  assert.match(sitemap.text, /\/projetos\/shopmind/);
  assert.match(sitemap.text, /\/projetos\/sneakers/);
  assert.match(sitemap.text, /\/projetos\/brag/);
  assert.match(sitemap.text, /\/projetos\/timesheet/);
  assert.doesNotMatch(sitemap.text, /fazenda|supfy|hotrio/i);

  const shopmind = await http("/projetos/shopmind");
  assert.equal(shopmind.status, 200, "shopmind case");
  assert.match(shopmind.text, /shopmind-agent\.vercel\.app/);
  assert.match(shopmind.text, /github\.com\/helisondias07\/shopmind-agent/);
  assert.match(shopmind.text, /17/);
  assert.doesNotMatch(shopmind.text, /Supfy|Nova Friburgo/);

  const sneakers = await http("/projetos/sneakers");
  assert.equal(sneakers.status, 200, "sneakers case");
  assert.match(sneakers.text, /Visitar site/);
  assert.match(sneakers.text, /href="https:\/\/sneakersnew\.com\.br\/"/);
  assert.match(sneakers.text, /checkout/);
  assert.doesNotMatch(sneakers.text, /github\.com\/helisondias07\/sneakers/);

  const supfy = await http("/projetos/supfy");
  assert.equal(supfy.status, 404, "supfy must 404");

  console.log("e2e http: ok");

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
    headless: true,
  });
  const page = await browser.newPage();

  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

  async function assertHomeAt(width, height, language) {
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.evaluate(() => document.fonts.ready);
    const home = await page.evaluate(() => {
      const name = document.querySelector(".portfolio-hero h1")?.getBoundingClientRect();
      const role = document.querySelector(".portfolio-hero-role")?.getBoundingClientRect();
      const cta = document.querySelector('.portfolio-hero a[href="#projetos"]')?.getBoundingClientRect();
      const roleLanguage = document.documentElement.lang === "en" ? "en" : "pt";
      return {
        lang: document.documentElement.lang,
        roleText: document.querySelector(`.portfolio-hero-role .i18n-${roleLanguage}`)?.textContent?.trim(),
        nameTop: name?.top ?? -1,
        nameBottom: name?.bottom ?? -1,
        roleTop: role?.top ?? -1,
        roleBottom: role?.bottom ?? -1,
        ctaBottom: cta?.bottom ?? -1,
        fold: innerHeight,
        overflow: document.documentElement.scrollWidth - innerWidth,
        projects: [...document.querySelectorAll(".portfolio-project h3")].map((el) => el.textContent?.trim()),
        download: document.querySelector("a[download]")?.getAttribute("href"),
        text: document.body.innerText,
      };
    });
    assert.equal(home.lang, language === "en" ? "en" : "pt-BR", `${width}px language`);
    assert.equal(home.roleText, language === "en" ? "AI Engineer · Full Stack Engineer" : "AI Engineer · Engenheiro Full Stack", `${width}px role copy`);
    assert.ok(home.nameTop >= 0 && home.nameBottom <= home.fold, `${width}x${height} name outside the fold`);
    assert.ok(home.roleTop >= 0 && home.roleBottom <= home.fold, `${width}x${height} role outside the fold`);
    assert.ok(home.ctaBottom > 0, `${width}x${height} projects CTA missing`);
    assert.ok(home.overflow <= 1, `${width}x${height} horizontal overflow ${home.overflow}px`);
    assert.deepEqual(home.projects.slice(0, 3), ["ShopMind", "Raiz Insights", "Supfy"], `${width}px selected project order`);
    assert.ok(home.text.includes(language === "en" ? "Extensive knowledge" : "Amplo conhecimento"), `${width}px About copy`);
    assert.ok(home.text.includes(language === "en" ? "The public demo uses fictional data and pre-generated answers, with no LLM." : "A demo pública usa dados fictícios e respostas pré-geradas, sem LLM."), `${width}px Raiz demo disclosure`);
    assert.ok(home.text.includes(language === "en" ? "No public demo." : "Sem demo pública."), `${width}px OasisEco demo disclosure`);
    assert.doesNotMatch(home.text, /75%|15\/20/, `${width}px Raiz metric removed`);
    assert.equal(home.text.toLowerCase().includes("hotrio"), false, `${width}px retired case visible`);
    assert.equal(home.download, language === "en" ? "/cv/helison-dias-cv.pdf" : "/cv/curriculo-helison-dias-cv.pdf", `${width}px CV language`);
  }

  for (const language of ["en", "pt"]) {
    await page.setCookie({ name: "lang", value: language, url: ORIGIN });
    await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle0" });
    await page.waitForSelector("a[download]");
    for (const [width, height] of [[320, 700], [360, 740], [390, 844], [430, 932], [768, 1024], [1280, 800], [1440, 900]]) {
      await assertHomeAt(width, height, language);
    }
  }
  await page.deleteCookie({ name: "lang" });

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle0" });
  await page.waitForSelector("a[download]");
  const langBefore = await page.$eval("html", (el) => el.getAttribute("lang"));
  await page.click("#lang");
  const langAfter = await page.$eval("html", (el) => el.getAttribute("lang"));
  assert.notEqual(langAfter, langBefore, "language toggle click intercepted");
  await page.click("#lang");

  const projectsLink = await page.$('nav.site a[href="#projetos"]');
  assert.ok(projectsLink, "Projects link in site nav");
  const projectsBox = await projectsLink.boundingBox();
  assert.ok(projectsBox);
  const navHit = await hitAt(page, projectsBox.x + projectsBox.width / 2, projectsBox.y + projectsBox.height / 2);
  assert.match(String(navHit.href), /#projetos/);
  await projectsLink.click();
  await page.waitForFunction(() => window.location.hash === "#projetos");

  const selectedLinks = await page.$$eval(".portfolio-project", (cards) =>
    cards.slice(0, 3).map((card) => ({
      title: card.querySelector("h3")?.textContent?.trim(),
      links: [...card.querySelectorAll("a")].map((a) => a.href),
    })),
  );
  assert.deepEqual(selectedLinks.map((card) => card.title), ["ShopMind", "Raiz Insights", "Supfy"]);
  assert.ok(selectedLinks[0].links.includes("https://shopmind-agent.vercel.app/"));
  assert.ok(selectedLinks[0].links.includes("https://github.com/helisondias07/shopmind-agent"));
  assert.ok(selectedLinks[1].links.includes("https://portfolio-painel-ia.vercel.app/"));
  assert.ok(selectedLinks[1].links.includes("https://github.com/helisondias07/portfolio-painel-ia"));
  assert.ok(selectedLinks[2].links.includes("https://supfy-mvp.vercel.app/"));
  assert.ok(selectedLinks[2].links.includes("https://github.com/helisondias07/supfy-mvp"));

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".nb");
  await page.click(".nb");
  assert.equal(await page.$eval(".nb", (el) => el.getAttribute("aria-expanded")), "true");
  const drawer = await page.evaluate(() => {
    const link = document.querySelector('nav.site .ls.open a[href="#sobre"]');
    if (!link) return { ok: false, reason: "missing sobre" };
    const r = link.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { ok: hit?.closest("a")?.getAttribute("href") === "#sobre", href: hit?.closest("a")?.getAttribute("href") ?? null };
  });
  assert.equal(drawer.ok, true, `drawer Sobre not clickable: ${JSON.stringify(drawer)}`);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const focusInsideNav = await page.evaluate(() => {
    const active = document.activeElement;
    return Boolean(active?.closest("nav.site .ls.open") || active?.closest("nav.site .nb"));
  });
  assert.equal(focusInsideNav, true, "Tab escaped mobile navigation drawer");
  await page.keyboard.press("Escape");
  assert.equal(await page.$eval(".nb", (el) => el.getAttribute("aria-expanded")), "false");

  const shotDir = process.env.E2E_SHOTS || (existsSync("/opt/cursor/artifacts") ? "/opt/cursor/artifacts" : join(tmpdir(), "portfolio-e2e"));
  mkdirSync(shotDir, { recursive: true });
  async function shot(path, file, width, height) {
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(`${ORIGIN}${path}`, { waitUntil: "networkidle0" });
    if (path.includes("#projetos") || path.startsWith("/projetos")) {
      await page.evaluate(() => document.getElementById("projetos")?.scrollIntoView());
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow, false, `horizontal scroll at ${width} ${path}`);
    await page.screenshot({ path: `${shotDir}/${file}`, fullPage: true });
  }

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle0" });
  await page.screenshot({ path: `${shotDir}/after_desktop_home.png`, fullPage: false });

  await shot("/#projetos", "selected_projects_1440.png", 1440, 900);
  await shot("/projetos/brag", "case_brag_1440.png", 1440, 900);
  await shot("/projetos/timesheet", "after_desktop_case_timesheet.png", 1440, 900);
  await shot("/projetos/shopmind", "case_shopmind_1440.png", 1440, 900);

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle0" });
  await page.screenshot({ path: `${shotDir}/after_mobile_home.png`, fullPage: false });
  await page.waitForFunction(() => document.querySelector(".nb") && getComputedStyle(document.querySelector(".nb")).display !== "none");
  await page.$eval(".nb", (el) => el instanceof HTMLElement && el.click());
  await page.screenshot({ path: `${shotDir}/after_mobile_menu.png`, fullPage: false });
  await page.keyboard.press("Escape");

  await shot("/#projetos", "selected_projects_390.png", 390, 844);
  await shot("/projetos/brag", "case_brag_390.png", 390, 844);
  await shot("/projetos/timesheet", "after_mobile_case_timesheet.png", 390, 844);
  await shot("/projetos/shopmind", "case_shopmind_390.png", 390, 844);

  await browser.close();
  console.log("e2e browser: ok (puppeteer-core +", CHROME, ")");
} catch (err) {
  failed = 1;
  console.error(err);
  if (stderr) console.error(stderr.slice(-2000));
} finally {
  server.kill("SIGTERM");
  await delay(300);
  process.exit(failed);
}
