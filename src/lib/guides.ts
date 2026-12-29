export type GuideSource = {
  label: string;
  url: string;
  legalReference: string;
};

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type MigrationGuide = {
  slug: string;
  title: string;
  summary: string;
  status: "needs-review" | "reviewed";
  reviewedAt: string;
  legalReferences: string[];
  sources: GuideSource[];
  sections: GuideSection[];
};

const law115 = {
  label: "Federal Law No. 115-FZ of 25 July 2002 — current consolidated text",
  url: "https://www.consultant.ru/document/cons_doc_LAW_37868/",
  legalReference: "Federal Law No. 115-FZ, On the Legal Status of Foreign Citizens in the Russian Federation",
};

export const migrationGuides: MigrationGuide[] = [
  {
    slug: "migration-basics",
    title: "Migration basics for international students",
    summary: "Understand the difference between a visa, migration registration, and a residence permit before preparing an application.",
    status: "needs-review",
    reviewedAt: "2026-12-29",
    legalReferences: ["Federal Law No. 109-FZ of 18 July 2006", "Federal Law No. 115-FZ of 25 July 2002"],
    sources: [
      { label: "Federal Law No. 109-FZ — migration registration", url: "https://www.consultant.ru/document/cons_doc_LAW_61569/", legalReference: "Federal Law No. 109-FZ of 18 July 2006, On Migration Registration of Foreign Citizens and Stateless Persons in the Russian Federation" },
      law115,
    ],
    sections: [
      {
        heading: "Three different things",
        paragraphs: [
          "A visa (when required) is an entry and stay document. Migration registration records where a foreign citizen is staying. A residence permit is a separate immigration status issued under the applicable law.",
          "These documents do different jobs. Having one does not automatically mean that the requirements for the others have been completed."
        ],
      },
      {
        heading: "Keep your records consistent",
        paragraphs: [
          "Keep copies of your passport, visa (if applicable), migration card (if issued), registration notice, university documents, and any application receipts. Check that names, dates, passport numbers, and addresses match across documents.",
          "Tell the responsible host, university office, or migration authority when your circumstances change. The responsible person and procedure depend on the situation."
        ],
      },
      {
        heading: "Before you act",
        bullets: [
          "Identify the exact status or service you are applying for.",
          "Check the current federal rules and the instructions of the competent regional МВД office or authorized service provider.",
          "Confirm the current document list, appointment method, fees, medical requirements, and submission location before travelling.",
          "Do not rely on another student's checklist as a universal legal requirement."
        ],
      },
    ],
  },
  {
    slug: "rvpo",
    title: "РВПО — temporary residence for education",
    summary: "A high-level explanation of the education-based temporary residence permit and who may qualify under Article 6.2.",
    status: "needs-review",
    reviewedAt: "2026-12-29",
    legalReferences: ["Federal Law No. 115-FZ of 25 July 2002, Article 6.2"],
    sources: [law115, {
      label: "Article 6.2 — education-based temporary residence permit",
      url: "https://www.consultant.ru/document/cons_doc_LAW_37868/a5e94ef8da2b4889c86521be15c448d51f4f30c3/",
      legalReference: "Federal Law No. 115-FZ, Article 6.2",
    }],
    sections: [
      {
        heading: "Who the education route covers",
        paragraphs: [
          "Article 6.2 describes an education-based temporary residence permit for eligible foreign citizens studying full-time in specified higher-education or postgraduate programmes at a state educational or state scientific organization. The law also refers to state accreditation for the listed higher-education programmes.",
          "Do not assume that every university, course, study format, or private educational institution qualifies. Confirm the institution's legal status, programme, study format, and accreditation before preparing an application."
        ],
      },
      {
        heading: "Application and checks",
        paragraphs: [
          "The law provides for an application to the territorial МВД body in the Russian region where the person studies, either directly or through an authorized route. It also provides for electronic submission through the Unified Portal of Public Services.",
          "The law requires fingerprint registration and photographing, subject to the different timing stated for an electronic application, and requires medical examination under Article 4.2. The exact practical sequence and supporting document list must be checked with the receiving authority."
        ],
      },
      {
        heading: "Validity and changes in study",
        paragraphs: [
          "Under Article 6.2, the permit is issued for the period of the qualifying study programme plus 180 calendar days after the end of the study period. The law states that МВД decides whether to issue or refuse the permit within two months after the application.",
          "The law sets a 30-day deadline for a permit holder who is expelled in connection with a qualifying transfer to another state educational or scientific organization to provide evidence of enrolment at the new organization. Other changes in study status can have separate consequences; ask МВД and your university before changing or ending your studies."
        ],
      },
      {
        heading: "Important",
        bullets: [
          "The legal route is not the same as an ordinary РВП; check that you are reading the rules for РВПО.",
          "A student's report about an officer, fee, medical centre, appointment, or local document checklist is personal experience, not a nationwide rule.",
          "Do not use an old checklist without checking the current version and your region."
        ],
      },
    ],
  },
  {
    slug: "vnzh",
    title: "ВНЖ — permanent residence permit",
    summary: "Understand the general residence route and the special post-study route for holders of РВПО.",
    status: "needs-review",
    reviewedAt: "2026-12-29",
    legalReferences: ["Federal Law No. 115-FZ of 25 July 2002, Article 8"],
    sources: [law115, {
      label: "Article 8 — permanent residence",
      url: "https://www.consultant.ru/document/cons_doc_law_37868/cd5e24d0cd9cb837fa7a84e8f45ab9df1a3dbbbb/",
      legalReference: "Federal Law No. 115-FZ, Article 8",
    }],
    sections: [
      {
        heading: "There is more than one route",
        paragraphs: [
          "Article 8 contains a general route for a foreign citizen who has lived in Russia for at least one year on the basis of a temporary residence permit, as well as categories that may apply without first obtaining an ordinary temporary residence permit.",
          "A separate provision, Article 8(1.1), concerns a person who holds РВПО and has completed a qualifying programme at a state educational or state scientific organization. The programme types and accreditation conditions are specified in the law."
        ],
      },
      {
        heading: "After completing studies with РВПО",
        paragraphs: [
          "Article 8(1.1) provides a ВНЖ route after completion of the qualifying programme. Article 8(2.1) states that an eligible person covered by Article 8(1.1) may submit the application within three years after completing the programme without first obtaining an ordinary РВП. Eligibility still depends on the statutory programme and institution conditions.",
          "Do not treat reports that a particular regional officer asks for a job, a job related to the degree, or continued study as a universal statutory condition. If a local office asks for additional evidence, request the legal basis and current official document list."
        ],
      },
      {
        heading: "Prepare carefully",
        bullets: [
          "Confirm that your РВПО and completed programme meet the statutory route.",
          "Check the current application form, filing channel, medical examination rules, fingerprinting requirements, fee (if any), and regional submission instructions.",
          "Keep official proof of programme completion and copies of your immigration documents.",
          "Ask the receiving МВД office to clarify any additional document request and its legal basis."
        ],
      },
    ],
  },
];

export function getGuide(slug: string): MigrationGuide | undefined {
  return migrationGuides.find((guide) => guide.slug === slug);
}
