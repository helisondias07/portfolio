import { dict } from "./dict";
import { LANG_COOKIE_PATTERN, LANG_KEY } from "./detect";

/** English is primary; Portuguese is shown only after an explicit saved choice. */
export function langBootScript() {
  const payload = JSON.stringify({ pt: dict.pt.meta, en: dict.en.meta }).replace(/</g, "\\u003c");
  const key = JSON.stringify(LANG_KEY);
  return `(function(){try{var T=${payload};var l=null;try{l=localStorage.getItem(${key})}catch(e){}if(l!=="pt"&&l!=="en"){var c=document.cookie.match(/${LANG_COOKIE_PATTERN}/);if(c)l=c[1]}if(l!=="pt"&&l!=="en")l="en";var m=T[l],root=document.documentElement;root.lang=m.htmlLang;root.dataset.lang=l;document.title=m.title;var set=function(s,v){var e=document.querySelector(s);if(e)e.setAttribute("content",v)};set('meta[name="description"]',m.description);set('meta[property="og:title"]',m.title);set('meta[property="og:description"]',m.description);set('meta[property="og:locale"]',m.locale);set('meta[name="twitter:title"]',m.title);set('meta[name="twitter:description"]',m.description)}catch(e){}})();`;
}
