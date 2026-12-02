"use client";

import { dict } from "@/lib/i18n/dict";
import { useLang } from "@/lib/i18n/store";
import Tx from "./Tx";

export default function CvDownload() {
  const lang = useLang();
  const href = lang === "pt" ? "/cv/curriculo-helison-dias-cv.pdf" : "/cv/helison-dias-cv.pdf";

  return (
    <a className="cvx" href={href} download>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2V8z" />
        <path d="M14 3v5h5" />
        <path d="M12 11v6" />
        <path d="m9 14.5 3 3 3-3" />
      </svg>
      <span><Tx pt={dict.pt.contact.cv} en={dict.en.contact.cv} /> <small>PDF</small></span>
    </a>
  );
}
