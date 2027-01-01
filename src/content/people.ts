import type { Lang } from "../lib/lang";

export type Role = "generalChair" | "programChair" | "areaChair" | "advisor";

export interface Person {
  id: string;
  /** Names stay in Latin script in both languages. */
  name: string;
  roles: Role[];
  affiliation: Record<Lang, string>;
  /** Path under /images/people/. Missing for people whose photo has not been supplied yet. */
  photo?: string;
  /** Page the photo came from, kept so a photo can be traced and removed. */
  photoSource?: string;
}

const SMAIL_SITE = "https://smail.org.sa/";

export const people: Person[] = [
  {
    id: "baharoon",
    name: "Mohammed Baharoon",
    roles: ["generalChair", "programChair"],
    affiliation: { en: "Harvard Medical School", ar: "كلية الطب بجامعة هارفارد" },
    photo: "/images/people/mohammed-baharoon.webp",
    photoSource: SMAIL_SITE,
  },
  {
    id: "aldeeri",
    name: "Prof. Abdulrahman Aldeeri",
    roles: ["programChair"],
    affiliation: {
      en: "Assistant Professor, King Saud University; Boston Children's Hospital (Harvard Medical School)",
      ar: "أستاذ مساعد، جامعة الملك سعود؛ مستشفى بوسطن للأطفال (كلية الطب بجامعة هارفارد)",
    },
    photo: "/images/people/abdulrahman-aldeeri.webp",
    photoSource: SMAIL_SITE,
  },
  {
    id: "bensmail",
    name: "Dr. Halima Bensmail",
    roles: ["areaChair"],
    affiliation: {
      en: "Principal Scientist, Qatar Computing Research Institute, Hamad Bin Khalifa University (HBKU)",
      ar: "كبير العلماء، معهد قطر لبحوث الحوسبة، جامعة حمد بن خليفة (HBKU)",
    },
    photo: "/images/people/halima-bensmail.webp",
    photoSource: "https://www.hbku.edu.qa/en/staff/halima-bensmail",
  },
  {
    id: "salem",
    name: "Dr. Mostafa Salem",
    roles: ["areaChair"],
    affiliation: {
      en: "Research Scientist, Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)",
      ar: "باحث علمي، جامعة محمد بن زايد للذكاء الاصطناعي (MBZUAI)",
    },
    photo: "/images/people/mostafa-salem.webp",
    photoSource: "https://mostafasalem.netlify.app/",
  },
  {
    id: "almasni",
    name: "Prof. Mohammed A. Al-masni",
    roles: ["areaChair"],
    affiliation: {
      en: "Assistant Professor, Department of Bioengineering, King Fahd University of Petroleum & Minerals (KFUPM)",
      ar: "أستاذ مساعد، قسم الهندسة الحيوية، جامعة الملك فهد للبترول والمعادن (KFUPM)",
    },
    photo: "/images/people/mohammed-al-masni.webp",
    photoSource: "https://bioe.kfupm.edu.sa/people/faculty/faculty-details/dr.-mohammed-a.-al-masni",
  },
  {
    id: "qiu",
    name: "Prof. Jianing Qiu",
    roles: ["areaChair"],
    affiliation: {
      en: "Assistant Professor of Personalized Medicine, Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)",
      ar: "أستاذ مساعد في الطب الشخصي، جامعة محمد بن زايد للذكاء الاصطناعي (MBZUAI)",
    },
    photo: "/images/people/jianing-qiu.webp",
    photoSource: "https://mbzuai.ac.ae/study/faculty/jianing-qiu/",
  },
  {
    id: "househ",
    name: "Prof. Mowafa Househ",
    roles: ["areaChair"],
    affiliation: {
      en: "Professor, College of Science and Engineering, Hamad Bin Khalifa University (HBKU)",
      ar: "أستاذ، كلية العلوم والهندسة، جامعة حمد بن خليفة (HBKU)",
    },
    photo: "/images/people/mowafa-househ.webp",
    photoSource: "https://www.hbku.edu.qa/en/staff/mowafa-househ",
  },
  {
    id: "razzak",
    name: "Prof. Imran Razzak",
    roles: ["areaChair"],
    affiliation: {
      en: "Associate Professor of Computational Biology, Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)",
      ar: "أستاذ مشارك في علم الأحياء الحسابي، جامعة محمد بن زايد للذكاء الاصطناعي (MBZUAI)",
    },
    photo: "/images/people/imran-razzak.webp",
    photoSource: "Supplied by the organizers",
  },
  {
    id: "alshehhi",
    name: "Prof. Aamna Al Shehhi",
    roles: ["areaChair"],
    affiliation: {
      en: "Assistant Professor of Electrical Engineering, Khalifa University",
      ar: "أستاذ مساعد في الهندسة الكهربائية، جامعة خليفة",
    },
    photo: "/images/people/aamna-al-shehhi.webp",
    photoSource: "https://www.ku.ac.ae/college-people/aamna-alshehhi",
  },
  {
    id: "aleissa",
    name: "Prof. Mariam AlEissa",
    roles: ["areaChair"],
    affiliation: {
      en: "Adjunct Professor, College of Medicine, Alfaisal University",
      ar: "أستاذ زائر، كلية الطب، جامعة الفيصل",
    },
    photo: "/images/people/mariam-aleissa.webp",
    photoSource: "Supplied by the organizers",
  },
  {
    id: "yaqub",
    name: "Prof. Mohammad Yaqub",
    roles: ["advisor"],
    affiliation: {
      en: "Associate Professor of Computer Vision, Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)",
      ar: "أستاذ مشارك في الرؤية الحاسوبية، جامعة محمد بن زايد للذكاء الاصطناعي (MBZUAI)",
    },
    photo: "/images/people/mohammad-yaqub.webp",
    photoSource: "https://mbzuai.ac.ae/academics/faculty-directory/mohammad-yaqub",
  },
  {
    id: "abdalrazaq",
    name: "Prof. Alaa Abd-Alrazaq",
    roles: ["advisor"],
    affiliation: {
      en: "Assistant Professor of Research in Population Health Sciences and Director of AI for Precision Women's Health, Weill Cornell Medicine-Qatar",
      ar: "أستاذ مساعد باحث في علوم صحة السكان ومدير الذكاء الاصطناعي لصحة المرأة الدقيقة، وايل كورنيل للطب في قطر",
    },
    photo: "/images/people/alaa-abd-alrazaq.webp",
    photoSource: "https://scholars.weill.cornell.edu/alaa-ali-abd-alrazaq",
  },
];

export function personById(id: string): Person {
  const found = people.find((person) => person.id === id);
  if (!found) throw new Error(`No person with id ${id}`);
  return found;
}

export const peopleWithoutPhoto: Person[] = people.filter((person) => !person.photo);
