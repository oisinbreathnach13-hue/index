/* ══════════════════════════════════════════════════════════════
   PROJECT TRINITY — EDITABLE SITE CONTENT
   ══════════════════════════════════════════════════════════════

   THIS IS THE ONLY FILE YOU NEED TO TOUCH TO UPDATE THE SITE WEEKLY.

   Edit the values below, save, commit/upload. No HTML, no CSS.

   ── HOW TO UPDATE THE WEEK ──────────────────────────────────
   1. Change `weekLabel` to the new date range.
   2. Edit the `schedule` list: one block per session.
   3. Anything with `timeTbc: true` shows as "Time TBC" on the site —
      remove that line once the time is confirmed.
   4. Set `bookingUrl` on a session to its PayHere / booking link.
      Leave it as "" and the button turns into "Enquire" and points
      at the contact form instead. Nothing breaks.

   ── IMPORTANT ───────────────────────────────────────────────
   Every time, price and location marked TBC / REVIEW below is a
   placeholder put in by the build, NOT a confirmed detail.
   Check each one before this goes public.
══════════════════════════════════════════════════════════════ */

window.TRINITY_DATA = {

  /* ─────────────────────────────────────────────────────────
     1. BOOKING — one place for all payment / form links
     ───────────────────────────────────────────────────────── */
  booking: {
    // Master PayHere checkout or booking-page link.
    // Until this is live, every "Book" button falls back to the
    // contact form automatically.
    defaultBookingUrl: "",

    // Intake questionnaire (Google Form / Tally / Typeform).
    intakeFormUrl: "",

    // Liability & waiver form — sent in the confirmation email.
    waiverFormUrl: "",

    // WhatsApp link for the flyer + footer. REVIEW: add the real number.
    whatsappUrl: "",

    // Newsletter signup endpoint (Mailchimp / Buttondown / Formspree).
    // Leave "" to reuse the existing Formspree contact endpoint.
    newsletterActionUrl: ""
  },

  /* ─────────────────────────────────────────────────────────
     2. THIS WEEK'S SCHEDULE  ← the homepage landing block
     ───────────────────────────────────────────────────────── */
  weekLabel: "Week of 8–14 December 2026",

  weekNote: "Sessions run rain or shine. New here? Start with a breathwork evening or the Consent Wheel tryout.",

  schedule: [
    {
      day: "Mon",
      time: "17:00",
      timeTbc: true,              // REVIEW: confirm time
      title: "Evening Breathwork",
      kind: "Breathwork",
      duration: "90 min",
      facilitator: "Oisín",
      price: "Sliding scale",     // REVIEW: confirm price
      note: "Weekly. Beginner friendly.",
      bookingUrl: ""
    },
    {
      day: "Wed",
      time: "09:00",
      timeTbc: true,              // REVIEW: confirm time
      title: "Men's Garden Workday",
      kind: "Land & build",
      duration: "2–3 hrs",
      facilitator: "Open crew",
      price: "Free · skill exchange",
      note: "Bring water and closed shoes. No experience needed.",
      bookingUrl: ""
    },
    {
      day: "Thu",
      time: "17:30",
      timeTbc: true,              // REVIEW: confirm time
      title: "Consent Wheel Tryout",
      kind: "Somatic workshop",
      duration: "2 hrs",
      facilitator: "Oisín & Lea",
      price: "Sliding scale",     // REVIEW: confirm price
      note: "First session of the somatic trilogy. Limited places.",
      bookingUrl: ""
    },
    {
      day: "Sat",
      time: "16:00",
      timeTbc: true,              // REVIEW: confirm time
      title: "Sinhala & English Exchange",
      kind: "Community",
      duration: "90 min",
      facilitator: "Community",
      price: "Free",
      note: "Open table. Locals and travellers both welcome.",
      bookingUrl: ""
    },
    {
      day: "Sun",
      time: "18:30",
      timeTbc: true,              // REVIEW: confirm time
      title: "Moon Fire Gathering",
      kind: "Sanctuary event",
      duration: "Open end",
      facilitator: "Community",
      price: "Free · bring something to share",
      note: "Music, fire, food. Family friendly.",
      bookingUrl: ""
    }
  ],

  /* ─────────────────────────────────────────────────────────
     3. UPCOMING / ONE-OFF EVENTS
     Add and remove freely. Shown under the weekly schedule.
     ───────────────────────────────────────────────────────── */
  upcoming: [
    {
      date: "Date TBC",           // REVIEW
      title: "Somatic Breathwork & Teaching Workshop",
      blurb: "A co-hosted 4-hour deep dive: breathwork practice plus the teaching frame behind it.",
      duration: "4 hrs",
      price: "Price TBC",         // REVIEW
      bookingUrl: ""
    },
    {
      date: "Date TBC",           // REVIEW
      title: "Composting & Regenerative Systems",
      blurb: "Hands-on with the 3-stage compost, biochar kiln and biogas digesters. Leave able to build your own.",
      duration: "Half day",
      price: "Free · skill exchange",
      bookingUrl: ""
    },
    {
      date: "Date TBC",           // REVIEW
      title: "Inner Team / Energy Workshop",
      blurb: "Part two of the somatic trilogy. Meeting the parts of yourself that run the show.",
      duration: "2 hrs",
      price: "Sliding scale",     // REVIEW
      bookingUrl: ""
    }
  ],

  /* ─────────────────────────────────────────────────────────
     4. THE WORKSHOP TRILOGY — with promo video slots
     Paste the YouTube video ID (the part after v=) into `youtubeId`.
     Leave "" and the video slot is simply hidden.
     ───────────────────────────────────────────────────────── */
  workshops: [
    {
      id: "consent",
      number: "01",
      title: "Consent",
      subtitle: "The Consent Wheel",
      blurb: "Where your yes, your no and your maybe actually live in the body — and how to feel the difference before you speak.",
      duration: "2 hrs",
      price: "Sliding scale",     // REVIEW
      youtubeId: "",              // REVIEW: add promo video ID
      bookingUrl: ""
    },
    {
      id: "inner-team",
      number: "02",
      title: "Inner Team / Energy",
      subtitle: "Meeting your parts",
      blurb: "The protector, the pleaser, the critic. Learning to hear them without being run by them.",
      duration: "2 hrs",
      price: "Sliding scale",     // REVIEW
      youtubeId: "",              // REVIEW: add promo video ID
      bookingUrl: ""
    },
    {
      id: "emotional-safety",
      number: "03",
      title: "Emotional Safety & Self-Trust",
      subtitle: "Coming back to your own word",
      blurb: "Building the internal ground that makes closeness possible — with yourself first, then with others.",
      duration: "2 hrs",
      price: "Sliding scale",     // REVIEW
      youtubeId: "",              // REVIEW: add promo video ID
      bookingUrl: ""
    }
  ],

  /* ─────────────────────────────────────────────────────────
     5. PARTICIPANT REFLECTIONS
     Empty list = the whole section stays hidden.
     Add entries after the Consent Wheel tryout.
     ───────────────────────────────────────────────────────── */
  testimonials: [
    // { quote: "…", name: "First name", context: "Consent Wheel, Dec 2026" }
  ],

  /* ─────────────────────────────────────────────────────────
     6. DIGITAL PRODUCTS
     Set `available: true` and add `checkoutUrl` to open sales.
     ───────────────────────────────────────────────────────── */
  products: [
    {
      title: "The Breathwork Workbook",
      format: "Written + audio download",
      price: "€10",
      priceNote: "Sliding scale — pay what you can",
      blurb: "The full practice written out, plus guided audio for each session. Everything we teach in the breathwork evenings, in your own hands.",
      status: "Coming December 2026",
      available: false,
      checkoutUrl: ""
    }
  ]
};
