/**
 * Canonical public contact routes.
 *
 * WHY THIS FILE EXISTS. Four legal pages, the trust page, the contact section
 * and the footer all show an address. This is the one place a public address
 * is written, so changing it is one edit rather than a search.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * THREE PUBLIC MAILBOXES ON THE COMPANY DOMAIN.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * `gaitai.in` has mail hosting (MX mx1/mx2.hostinger.com, SPF
 * `include:_spf.mail.hostinger.com`, confirmed by DNS lookup on 2026-10-08),
 * and the company provisioned three role mailboxes for the public:
 *
 *   contact@gaitai.in   general enquiries, and every policy/legal purpose below
 *   demo@gaitai.in      provisioned; no longer published (commercial
 *                       enquiries go to contact@, the official channel)
 *   support@gaitai.in   technical and customer support
 *
 * Earlier this file published a personal Gmail inbox because the domain had no
 * MX record and every `@gaitai.in` address silently discarded mail. That is no
 * longer true; `npm run site:doctor` checks the MX record on every run and
 * will fail again if it disappears.
 *
 * NEVER PUBLISH A PERSON'S MAILBOX. Individual `@gaitai.in` accounts are
 * internal aliases. They do not appear in this file, the footer, metadata or
 * structured data. A role mailbox survives staff changes; a name does not.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * WHY THE PURPOSE KEYS SURVIVE, MOSTLY POINTING AT ONE ADDRESS.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Each surface declares WHICH channel it means. If a dedicated `privacy@` or
 * `security@` mailbox is ever provisioned, it is a one-line change here that
 * moves only that page. Before pointing a key at a new mailbox, send it a test
 * message and confirm a person receives it.
 */

/** General enquiries. The address Organization structured data publishes. */
export const PUBLIC_CONTACT_EMAIL = "contact@gaitai.in";
/**
 * Provisioned role mailbox, kept for reference only. Commercial enquiries are
 * published on contact@gaitai.in, the company's official channel.
 */
export const DEMO_EMAIL = "demo@gaitai.in";
/** Technical and customer support. */
export const SUPPORT_EMAIL = "support@gaitai.in";

export const contact = {
  /** General enquiries. */
  general: PUBLIC_CONTACT_EMAIL,
  /** Product enquiries, deployment and commercial licensing. */
  demo: PUBLIC_CONTACT_EMAIL,
  /** Technical and customer support. */
  support: SUPPORT_EMAIL,
  /** Privacy questions and data-subject requests. */
  privacy: PUBLIC_CONTACT_EMAIL,
  /** Terms, IP and the agreement that would govern a deployment. */
  legal: PUBLIC_CONTACT_EMAIL,
  /** Security disclosure and procurement review. */
  security: PUBLIC_CONTACT_EMAIL,
  /** Responsible-use and governance questions. */
  responsibleAi: PUBLIC_CONTACT_EMAIL,
  /** The route the footer's mail icon opens, beside the social profiles. */
  social: PUBLIC_CONTACT_EMAIL,
} as const;

/**
 * Subject lines prefilled when a visitor opens their mail app from the
 * footer or the contact section, so the inbox can be sorted at a glance.
 */
export const mailSubjects = {
  general: "GaitAI Enquiry",
  demo: "GaitAI Product Enquiry",
  support: "GaitAI Support Request",
} as const;

/**
 * The three direct routes in the order the footer and the contact section
 * present them: the general address first, the commercial ask second, help
 * last.
 */
export const directEmails = [
  { key: "general", label: "Contact", address: PUBLIC_CONTACT_EMAIL, subject: mailSubjects.general },
  { key: "demo", label: "Product Enquiry", address: PUBLIC_CONTACT_EMAIL, subject: mailSubjects.demo },
  { key: "support", label: "Support", address: SUPPORT_EMAIL, subject: mailSubjects.support },
] as const;

/**
 * The public profiles, in the order they are presented everywhere.
 *
 * WHY THIS LIVES HERE. The footer held these URLs inline and was the only
 * place in the repository that knew them, so the Organization JSON-LD in
 * `layout.tsx` asserted no `sameAs` at all — the profiles existed on the page
 * but not in the structured data, which is the half search engines read. One
 * exported list, two consumers.
 *
 * THE GITHUB URL WAS WRONG, and this is the note explaining why it changed.
 * The footer pointed at `github.com/gaitai`, which is a real account — a
 * stranger's, with no bio, no affiliation and one public repository called
 * "Movie". The company's actual organisation is `GaitAI-analysis`, which is
 * where this very repository is hosted (`git remote -v`) and which publicly
 * describes itself as "a research-led AI platform for gait biometrics...".
 * Every visitor who clicked the footer's GitHub glyph was sent to an
 * unrelated person's profile. Verified against both URLs on 2026-09-04 before
 * changing it.
 *
 * ORDER IS DELIBERATE and matches the footer's rationale: the company page
 * first, then the way to reach a person, then the feed, then the code.
 */
export const socialProfiles = {
  linkedin: "https://www.linkedin.com/company/gaitai-analysis/",
  x: "https://x.com/GaitAI4all",
  /* GaitAI Research Labs. Verified 2026-10-10: `@GaitAI-Labs` and the older
     handle `@GaitAI-b3f` both resolve to channel UCLCFIrMoMzaAWxPZKmhWmgQ
     ("Gait AI"), whose canonical handle is `@GaitAI-Labs` — so that is the
     URL published. */
  youtube: "https://www.youtube.com/@GaitAI-Labs",
  /* The company's Instagram, `@gait.analysis`. Verified 2026-10-13: the
     profile resolves (HTTP 200) and it is the account the company designated
     as official. A brand account, not a person's — see NEVER PUBLISH A
     PERSON'S MAILBOX above; the same rule applies to profiles. */
  instagram: "https://www.instagram.com/gait.analysis/",
  /* The GitHub organisation is deliberately NOT published (2026-12-05): the
     corporate site links no source repositories or code hosting. */
} as const;

/**
 * The same profiles as a flat list, for the `sameAs` array in structured
 * data. The mailbox is not included: `sameAs` takes URLs that identify the
 * organisation, and a `mailto:` is a contact route, not an identity. Nor is
 * WhatsApp below, for the same reason.
 */
export const socialProfileUrls = Object.values(socialProfiles);

/**
 * WhatsApp chat with the company. A CONTACT ROUTE, not a profile: it sits
 * beside the mail glyph in the footer and in the Engage column, and stays out
 * of `socialProfiles` and `sameAs`.
 *
 * The number is the business line the company designated for this channel.
 * Verified 2026-10-13: `wa.me/918901352622` redirects to WhatsApp's send
 * endpoint, which recognises it as a well-formed Indian mobile number and
 * renders it as +91 89013 52622 with "Continue to WhatsApp Web" (a malformed
 * number is shown unformatted). Whether a number is REGISTERED on WhatsApp
 * can only be confirmed from a WhatsApp account; the company confirmed this
 * one is theirs. No person's name is attached to it anywhere on the site —
 * see NEVER PUBLISH A PERSON'S MAILBOX above.
 */
export const WHATSAPP_NUMBER = "918901352622";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_LABEL = "Chat on WhatsApp";

/** The on-site form, which is always available as a second route. */
export const CONTACT_FORM_HREF = "/#contact";

/**
 * Meeting booking through Cal.com. One definition for the header button, the
 * footer link and the /book-demo page.
 *
 * Verified 2026-10-10 against cal.com: the profile `gait-ai-kbqznq` publishes
 * "15 min meeting" and "30 min meeting", both with open weekday slots from
 * 09:00 IST. The profile also has a hidden "Secret meeting" event; it is
 * deliberately not listed here and must not be linked publicly.
 */
export const BOOK_DEMO_HREF = "/book-demo";
export const CAL_ORIGIN = "https://app.cal.com";
export const CAL_EMBED_SCRIPT = `${CAL_ORIGIN}/embed/embed.js`;
export const CAL_USERNAME = "gait-ai-kbqznq";

/* Titles must match the event names in Cal.com (Event Types → title), which
   appear on Cal.com's confirmation, the calendar invitation and the emails. */
export const meetingTypes = [
  {
    id: "15min",
    calLink: `${CAL_USERNAME}/15min`,
    minutes: 15,
    title: "Quick Introduction",
    description: "For initial conversations, project inquiries, and research introductions.",
  },
  {
    id: "30min",
    calLink: `${CAL_USERNAME}/30min`,
    minutes: 30,
    title: "Product Demo & Technical Discussion",
    description: "Discuss MobilityCare, SecureVision, MotionSense and Clinical Studio requirements, integration and deployment.",
  },
] as const;

/** Cal.com's own pages for an existing booking: cancel, reschedule, view. */
export const calBookingUrl = (uid: string) => `https://cal.com/booking/${encodeURIComponent(uid)}`;
export const calRescheduleUrl = (uid: string) => `https://cal.com/reschedule/${encodeURIComponent(uid)}`;

export type MeetingType = (typeof meetingTypes)[number];
/** The public Cal.com page for a meeting type: the fallback when the embed cannot load. */
export const calPublicUrl = (m: MeetingType) => `https://cal.com/${m.calLink}`;

/** `mailto:` link, with an optional prefilled subject (percent-encoded). */
export const mailto = (address: string, subject?: string) =>
  subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
