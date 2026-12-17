export const papers = {
  meta: {
    title: "Call for papers",
    description: "Call for papers for The First SMAIL Conference: seven medical AI tracks, double-blind review on OpenReview, dates, paper formats, awards, and ethics and policies.",
  },
  lead: "The conference invites research papers in seven areas of medical AI. Every paper is reviewed double-blind by at least three reviewers.",
  review: {
    title: "Submission and review",
    intro: "Papers are submitted and reviewed on OpenReview. The date submissions open will be announced on this page.",
    steps: [
      "Initial screening for scope and formal requirements",
      "Double-blind review by at least three reviewers per full paper",
      "Final decision with reviewer comments, then assignment of a presentation format",
    ],
    criteria: "Reviewers assess novelty, methodological rigor, clinical significance, and evaluation and reproducibility.",
    chairs: "Each track has an Area Chair who assigns papers to reviewers and oversees their evaluation.",
    publicationTitle: "Publication",
    publicationText: "Accepted full papers will be published in the conference proceedings, which are planned to be ready by the conference day. Short papers are not included in the proceedings.",
  },
  dates: {
    title: "Dates",
    submission: "Paper submission deadline",
    notification: "Acceptance notification",
    finalPapers: "Final papers due",
    conference: "Conference day",
    note: "Dates are subject to change.",
  },
  formats: {
    title: "Paper formats",
    intro: "Full papers are the main submission type. Every accepted paper is presented as a poster, and about 10% are also presented orally based on reviewer scores and Area Chair recommendations.",
    items: [
      { term: "Full paper", text: "The main submission type. Accepted papers need a final camera-ready copy." },
      { term: "Short paper", text: "4 to 6 pages, for a more compact contribution. Short papers are not included in the proceedings. This type is optional and will be announced with the submission details." },
      { term: "Poster", text: "A juried type for applied or early-stage work, shown in the poster session." },
      { term: "Demo", text: "Live or recorded demonstrations of deployed or deployable medical AI systems." },
    ],
  },
  awards: {
    title: "Awards",
    items: ["Best paper", "Best poster", "Best paper using Saudi or MENA data"],
  },
  ethics: {
    title: "Ethics and policies",
    reviewTitle: "Review integrity",
    coiBody: "The Program Chair does not submit papers to the first edition, and track chairs are recused from anything related to their own papers. Sponsor representatives hold no position on the scientific committee.",
    dataTitle: "Data governance and disclosure",
    dataBody: "Authors must disclose ethics approvals and data governance for any clinical or health data used in their submission.",
    publicationTitle: "Responsible publication",
    publicationBody: "Priority is given to reproducibility and clinically meaningful evaluation over benchmark performance alone.",
    misconductTitle: "Misconduct and dual submission",
    misconductBody: "The conference follows standard academic norms on plagiarism and dual submission.",
    contact: "Questions about the call or these policies can be sent to the organizing team.",
  },
};
