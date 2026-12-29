import Link from "next/link";
import SiteHeader from "@/components/site-header";

const sections = [
  {
    title: "Work in Russia",
    text: "Work authorization depends on your immigration status, citizenship, study status, and the type of work. A student’s personal experience or another person’s document list is not a universal rule. Before signing an employment contract or starting work, confirm whether your status permits the work and whether any separate permit, notification, or university condition applies.",
    items: ["Ask the competent МВД office or an official government service which work route applies to your status.", "Confirm the employer’s obligations and any required notices or permits before your first working day.", "Keep your passport, migration registration, status document, employment contract, and official receipts together; the exact set depends on your case."],
  },
  {
    title: "РВПО — prepare before applying",
    text: "The uploaded case studies describe practical checks reported by students, not a single official nationwide checklist. Applicants repeatedly mention checking that passport details, translations, application forms, medical documents, university details, and supporting records match exactly. Requirements, medical centres, appointment channels, and accepted formats must be confirmed for your region and application date.",
    items: ["Check the current official list with the receiving МВД office or authorized migration centre.", "Compare names, dates, passport details, university name, and all form entries against the original documents.", "Confirm which medical centres and medical-document validity periods are accepted for your application.", "Ask whether originals, copies, translations, photographs, fingerprints, or additional forms are required in your specific case."],
  },
  {
    title: "ВНЖ — documents mentioned in the supplied information",
    text: "The supplied Persian file lists the following items for a ВНЖ application based on РВПО. This is a source-derived checklist, not a verified current official list. Fees, photo specifications, financial evidence, forms, and other requirements can change; confirm every item with the competent МВД office before applying.",
    items: ["Passport, migration card, and valid migration registration.", "Official Russian translation of all passport pages.", "Original university diploma and a copy.", "Certificate confirming completion of studies (Справка об окончании ВУЗа).", "Two copies of the ВНЖ application form.", "Medical certificates (medical examination).", "State-fee payment receipt — the supplied file states 6,000 RUB; verify the current amount.", "Four colour photographs, 35 × 45 mm.", "Proof of financial means."],
  },
];

export default function WorkPage() {
  return <main className="content-page"><SiteHeader />
    <section className="content-hero"><span className="eyebrow">WORK · РВПО · ВНЖ</span><h1>Work and document preparation<span className="accent-dot">.</span></h1><p>Understand work-related questions and prepare for residence applications. The right documents depend on your status, region, and current rules.</p></section>
    <section className="content-section">
      <div className="notice-panel"><strong>Important — check before you apply</strong><p>This page combines practical notes from the supplied student-information file with general preparation guidance. Student reports are not law. The ВНЖ list below is reproduced from the supplied file and has not yet been verified against the latest official requirements. Do not rely on it as a final checklist.</p></div>
      {sections.map((section) => <article className="article-section" key={section.title}><h2>{section.title}</h2><p>{section.text}</p><ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}
      <p><Link className="solid-link" href="/guides/rvpo">Read the РВПО guide ↗</Link> <Link className="solid-link" href="/guides/vnzh">Read the ВНЖ guide ↗</Link></p>
    </section>
    <footer className="content-footer">Informy · General information, not legal advice. Confirm current requirements with official authorities.</footer>
  </main>;
}
