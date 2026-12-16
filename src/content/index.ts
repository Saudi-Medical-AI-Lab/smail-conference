import type { Lang } from "../lib/lang";
import { attend as arAttend } from "./ar/attend";
import { common as arCommon } from "./ar/common";
import { home as arHome } from "./ar/home";
import { news as arNews } from "./ar/news";
import { organizers as arOrganizers } from "./ar/organizers";
import { papers as arPapers } from "./ar/papers";
import { program as arProgram } from "./ar/program";
import { registration as arRegistration } from "./ar/registration";
import { sponsors as arSponsors } from "./ar/sponsors";
import { tracks as arTracks } from "./ar/tracks";
import { attend } from "./en/attend";
import { common } from "./en/common";
import { home } from "./en/home";
import { news } from "./en/news";
import { organizers } from "./en/organizers";
import { papers } from "./en/papers";
import { program } from "./en/program";
import { registration } from "./en/registration";
import { sponsors } from "./en/sponsors";
import { tracks } from "./en/tracks";

const en = { common, tracks, home, program, papers, registration, attend, organizers, sponsors, news };
export type Copy = typeof en;

const ar: Copy = {
  common: arCommon,
  tracks: arTracks,
  home: arHome,
  program: arProgram,
  papers: arPapers,
  registration: arRegistration,
  attend: arAttend,
  organizers: arOrganizers,
  sponsors: arSponsors,
  news: arNews,
};

export const copy: Record<Lang, Copy> = { en, ar };
