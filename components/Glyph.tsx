import { gearPoints, toPath } from "@/lib/gear";

const big = toPath(gearPoints(14), 7);
const small = toPath(gearPoints(9), 7);
const s = { fill: "none", stroke: "currentColor", strokeWidth: 7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Small drawings for the service cards. */
export default function Glyph({ slug }: { slug: string }) {
  return (
    <svg className="glyph" viewBox="0 0 240 170" aria-hidden="true">
      {slug === "website-development" && (
        <g {...s}>
          <rect x="14" y="14" width="212" height="142" rx="14" />
          <path d="M14 48H226" />
          <rect x="38" y="72" width="76" height="60" fill="currentColor" stroke="none" rx="4" />
          <path d="M138 78H200M138 102H200M138 126H172" />
        </g>
      )}
      {slug === "web-app-development" && (
        <g {...s}>
          <rect x="14" y="14" width="212" height="142" rx="14" />
          <path d="M84 14V156M155 14V156M14 61H226M14 109H226" />
          <rect x="88" y="65" width="63" height="40" fill="currentColor" stroke="none" />
        </g>
      )}
      {slug === "business-process-automation" && (
        <g fill="currentColor">
          <path d={big} transform="translate(78 86) rotate(4)" />
          <path d={small} transform="translate(158.5 86) rotate(20)" />
          <circle cx="78" cy="86" r="17" fill="var(--card)" />
          <circle cx="158.5" cy="86" r="11" fill="var(--card)" />
        </g>
      )}
      {slug === "online-booking-systems" && (
        <g {...s}>
          <rect x="34" y="28" width="172" height="128" rx="14" />
          <path d="M34 66H206M78 12V42M162 12V42" />
          <circle cx="146" cy="110" r="25" fill="currentColor" stroke="none" />
          <path d="M66 96H96M66 126H96" />
        </g>
      )}
      {slug === "admin-dashboards" && (
        <g {...s}>
          <path d="M20 112A60 60 0 0 1 140 112" />
          <path d="M80 112L112 76" />
          <circle cx="80" cy="112" r="11" fill="currentColor" stroke="none" />
          <path d="M20 152H220M168 118V84M194 118V54M220 118V26" strokeWidth="14" strokeLinecap="butt" />
        </g>
      )}
      {slug === "whatsapp-automation" && (
        <g {...s}>
          <path d="M28 14H150a14 14 0 0 1 14 14V72a14 14 0 0 1-14 14H60L30 108V86a14 14 0 0 1-14-14V28a14 14 0 0 1 12-14Z" />
          <path d="M184 62h24a14 14 0 0 1 14 14v44a14 14 0 0 1-14 14v24l-30-24H98a14 14 0 0 1-14-14v-8h86a14 14 0 0 0 14-14Z" fill="currentColor" />
          <path d="M48 42H132M48 62H100" />
        </g>
      )}
      {slug === "ai-assistants" && (
        <g {...s}>
          <circle cx="120" cy="85" r="72" />
          <path d="M120 27L170 114H70Z" />
          <circle cx="120" cy="85" r="15" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  );
}
