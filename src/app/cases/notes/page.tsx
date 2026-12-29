import Link from "next/link";
import SiteHeader from "@/components/site-header";

const notes = [
  {
    title: "Check every document as one consistent set",
    source: "Recurring lesson across the supplied РВПО and ВНЖ reports",
    body: "Several students described problems caused by small differences between documents: names, dates, passport details, university names, patronymics, signatures, translations, and entries copied into application forms. One document can be correct on its own while still conflicting with another.",
    actions: ["Compare every form field against the original passport and supporting document.", "Check that the university name matches the official certificate exactly.", "Review passport translations, signatures, dates, and all pages before booking or attending."],
  },
  {
    title: "Treat application forms as a high-risk part of preparation",
    source: "Reports from Sakharova and other regional offices",
    body: "Students repeatedly reported being asked to correct application forms, sometimes after more than one visit. Some reports mention being able to edit a digital copy at or near the centre, but availability of computers, printers, USB access, or staff assistance is not guaranteed.",
    actions: ["Keep an editable copy of your form and a backup accessible offline.", "Check the current form version and instructions before filling it in.", "Bring printed copies where the receiving office asks for them; do not assume on-site editing facilities exist."],
  },
  {
    title: "Confirm medical-document details before the appointment",
    source: "Multiple РВПО reports",
    body: "The reports describe differences in accepted medical centres, validity periods, and how medical results were entered into forms. One report says a document from a different provider was not accepted at that location. This is a report of a particular process, not a universal rule.",
    actions: ["Ask the exact receiving office which medical providers and document formats it currently accepts.", "Check validity dates and make sure form entries match the medical certificate character-for-character.", "Keep originals and copies together and confirm whether additional tests are required for your category."],
  },
  {
    title: "Appointment systems and queues vary by city",
    source: "Reports from Moscow, Ufa, Kazan, and Saint Petersburg",
    body: "The supplied experiences describe different appointment channels and waiting patterns. Some students used online booking, others reported in-person booking, and some described long queues or limited same-day tickets. A process reported in one city should not be assumed to apply elsewhere.",
    actions: ["Confirm the correct office, address, entrance, booking method, and required appointment record for your own region.", "Check whether a separate appointment is needed for document submission and collection.", "Allow extra time and avoid scheduling work or classes immediately after an appointment."],
  },
  {
    title: "Keep every receipt, reference slip, and appointment number",
    source: "Reports describing multi-stage submission and collection",
    body: "Several experiences mention queue tickets, payment receipts, submission certificates, and collection slips being used at different stages. Losing one can make it harder to follow up or prove what was submitted.",
    actions: ["Photograph or scan receipts and official slips as soon as you receive them.", "Keep originals in a dedicated folder and bring the documents requested for collection.", "Write down the date of submission and any official collection date you were given."],
  },
  {
    title: "Do not rely on one status page or one verbal answer",
    source: "Reports about checking application readiness",
    body: "One student reported that an online status page did not reflect the actual readiness of a document, while another described receiving different answers at separate counters. This does not mean an official status tool is useless; it means applicants should confirm the correct follow-up procedure with the responsible office.",
    actions: ["Use the official status channel where one is provided, but follow the collection instructions on your receipt.", "If information conflicts, politely ask which office or official channel can confirm the case status.", "Do not make travel plans based only on another applicant’s timeline."],
  },
  {
    title: "Prepare for the collection stage separately",
    source: "РВПО collection reports",
    body: "The reports show that collection can involve a different queue, a separate set of documents, and additional steps such as checking registration or student status. Processing times in the examples vary and should not be treated as guaranteed service standards.",
    actions: ["Read the collection slip carefully and confirm the current list of documents to bring.", "Check whether your passport, migration registration, student card, or other records are required.", "Allow for delays and verify visa or travel implications with the competent authority before leaving Russia."],
  },
  {
    title: "For ВНЖ, check financial and employment evidence carefully",
    source: "ВНЖ reports, including the supplied 2026 experiences",
    body: "The ВНЖ reports describe questions about employment history, bank certificates, financial documents, and supporting records. One student reported a discrepancy between a bank certificate wording and the wording requested by an officer; another reported that omitted employment information conflicted with records visible in a government account. These are case-specific reports, not a universal document standard.",
    actions: ["Make application history complete and consistent with official records.", "Ask the receiving office what financial evidence and bank-certificate wording it currently accepts.", "Check the current legal basis and regional practice before relying on employment or further-study plans."],
  },
  {
    title: "Keep your registered address and real living arrangements consistent",
    source: "One migration-check report in the supplied material",
    body: "A student described an unannounced address check. This is an individual report, but it is a useful reminder not to treat migration registration as a formality detached from where you actually live.",
    actions: ["Understand the responsibilities attached to your registration address.", "Keep your landlord or accommodation provider informed where required.", "If your living arrangements change, check the official procedure and deadlines for updating registration."],
  },
];

export default function CaseStudyNotesPage() {
  return <main className="content-page"><SiteHeader />
    <section className="content-hero"><span className="eyebrow">LEARNING FROM STUDENT REPORTS</span><h1>Practical notes from case studies<span className="accent-dot">.</span></h1><p>These notes summarise recurring lessons from student experiences shared in a group. Personal reports can help applicants prepare, but they are not official rules, guaranteed outcomes, or a substitute for checking current requirements.</p></section>
    <section className="content-section">
      <div className="notice-panel"><strong>How to read these notes</strong><p>We have generalised the reports and removed personal names and identifying details. Dates, fees, processing times, office practices, and accepted documents can change. Confirm the current procedure with the competent МВД office or official service for your region.</p></div>
      <div className="content-grid">{notes.map((note, index) => <article className="content-card" key={note.title}><span className="category-label">PRACTICAL NOTE {String(index + 1).padStart(2, "0")}</span><h2>{note.title}</h2><p>{note.body}</p><small>{note.source}</small><ul>{note.actions.map((action) => <li key={action}>{action}</li>)}</ul></article>)}</div>
      <p><Link className="solid-link" href="/cases">Back to case studies ↗</Link></p>
    </section>
    <footer className="content-footer">Informy · Student experiences are not legal advice.</footer>
  </main>;
}
