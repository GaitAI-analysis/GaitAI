/** Standalone health-record product. Deliberately outside the movement-module registry. */
export const gaitaiCare = {
  name: "GaitAI Care",
  tagline: "Your health records. Your history. Your insights.",
  description: "A personal and family health-record organiser. Keep medical documents, medicines and everyday care together, with a history you can return to.",
  href: "/gaitai-care/",
  /** Access is arranged through GaitAI; the corporate site never links the running application. */
  access: "mailto:contact@gaitai.in?subject=GaitAI%20Care%20%C2%B7%20Access%20request",
  download: "/gaitai-care/download/",
  /** The launch announcement of 13 October 2026, at a permanent address. */
  launch: "/gaitai-care/launch/",
  launchDate: "2026-10-13",
  privacy: "https://care.gaitai.in/privacy.html",
  /** The public explanation page for the private technical documentation. */
  documentation: "/insights/wiki/gaitai-care/",
  release: {
    version: "1.0.0",
    bytes: 4602976,
    sha256: "84e2f871c288444695ddb4ff74636183d17a2f14fd1ccb9af6952c11254c5ddd",
    // Fail closed: only set after comparison with the original approved release report.
    apk: null as string | null,
  },
} as const;
