export const attend = {
  meta: {
    title: "Attend",
    description: "Venue, practical information and answers to common questions for the First SMAIL Conference in Riyadh.",
  },
  lead: "Venue, practical information and answers to common questions about the conference.",
  venue: {
    title: "Venue and travel",
    date: "Date",
    dateValue: "{date:conference}",
    dateNote: "Subject to change",
    city: "City",
    cityValue: "Riyadh, Saudi Arabia",
    cityNote: "In person",
    place: "Venue",
    placeValue: "SDAIA Main Building",
    placeNote: "Digital City, Riyadh",
    travelTitle: "Travel and hotels",
    travelText: "Travel and hotel guidance will be announced on this page.",
  },
  participants: {
    title: "Information for participants",
    modeTerm: "Attendance",
    modeText: "The conference is held in person, with up to 200 participants on site. Virtual attendance has not been announced.",
    languageTerm: "Language",
    languageText: "Conference materials and this website are available in English and Arabic.",
    conductTerm: "Code of conduct",
    conductText: "We expect a respectful, inclusive environment from every attendee, speaker and volunteer.",
    visaTerm: "Visas and what to bring",
    visaText: "Visa information and a list of what to bring will be announced on this page.",
  },
  faq: {
    title: "FAQ",
    items: [
      {
        question: "Who can submit a paper?",
        answer: "Students and researchers working on medical AI. A submission needs a clear focus on a medical or clinical use of AI.",
      },
      {
        question: "What paper types are accepted?",
        answer: 'Full papers, posters and demos. A short paper type may also be offered. Every accepted paper is presented as a poster. Details are in the <a href="page:papers">call for papers</a>.',
      },
      {
        question: "Where and when is the conference?",
        answer:
          "It is a one-day conference in Riyadh on {date:conference}, held at the SDAIA Main Building in Digital City. Dates are subject to change.",
      },
      {
        question: "What are the deadlines?",
        answer:
          "Paper submission closes on {date:submission}. Acceptance notifications go out on {date:notification}. Final papers are due on {date:finalPapers}. Dates are subject to change.",
      },
      {
        question: "Is attendance in person only?",
        answer: "The conference is held in person in Riyadh, with up to 200 participants on site. Virtual attendance has not been announced.",
      },
      {
        question: "What is the review process?",
        answer: "Papers are submitted through OpenReview and reviewed double-blind. Each full paper has at least three reviewers.",
      },
      {
        question: "How can my organization sponsor the conference?",
        answer: 'See the <a href="page:sponsors">sponsors page</a> for the sponsorship tiers, or contact the organizing team.',
      },
      {
        question: "I have another question. Who do I contact?",
        answer: 'Write to <a href="mailto:admin@smail.org.sa">admin@smail.org.sa</a>.',
      },
    ],
  },
  contact: {
    title: "Contact",
    text: "Questions about the conference can be sent to the organizing team.",
  },
};
