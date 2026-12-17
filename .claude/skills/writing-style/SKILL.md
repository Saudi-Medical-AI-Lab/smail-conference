---
name: writing-style
description: "Use for any text you write: docs, comments, commit messages, pull request text, and the words on the site in English and Arabic. Plain words, no machine tells, no invented dates, fees or names"
---

# Writing style: plain text that does not read as machine-made

Applies to everything you write: docs, comments, commit messages, pull request text, and the words on every page in both languages.

Run the `humanizer` skill over any English text longer than a few sentences before you hand it in. The list below comes from Wikipedia's "Signs of AI writing" guide.

## Rules

1. **Plain words.** "use", not "utilize". "help", not "facilitate". "so", not "in order to".
2. **No em dashes.** Use a period, a comma, a colon or parentheses. Do not swap them for spaced en dashes. `make check` fails on an em dash.
3. **Cut the words that give it away:** delve, crucial, pivotal, tapestry, landscape, realm, testament, vibrant, seamless, robust, comprehensive, leverage, streamline, ensure, foster, underscore, showcase, "it is important to note".
4. **No padding.** No opening that restates the question. No closing that restates the text. No "In conclusion".
5. **No forced threes.** Do not group things in threes to sound complete. List the real number.
6. **No "not just X, but Y"** and no "more than an event, it is a movement".
7. **Say the specific thing.** Replace "many sessions" with the number. Replace "various" and "several" with the real count.
8. **Active voice, short sentences.** One idea each. Vary length a little.
9. **No promotional tone.** Describe, do not sell.
10. **Do not hedge in stacks.** Say it, or say what you do not know.
11. **Facts come from the owner or the program source.** Dates, fees, deadlines, speakers and sponsors are never invented, guessed or copied from another conference. Dates stay "proposed" in our files until the committee confirms, and the page shows "Subject to change". If a fact is missing, tell the owner. On the page, say what the visitor can expect ("will be announced on this page"), never "TBA".

## Visitor text: only what a visitor needs

Page text is for people who come to attend or submit. It says what the conference is, when, where and what to do. It never shows how the organizers work.

- No internal process words: "once the committee confirms", "pending", "TBA", "placeholder", "route your question", "to be decided by". `tools/check_site.py` fails on them in the built pages.
- No private details: no personal emails, no names of people who have not agreed to appear, no internal contacts. The public address is `admin@smail.org.sa`.
- Look at how other conferences write their pages: a short fact, a date, a link, a button. Do the same. If something is not ready, leave it out or say when to look again.
- Separate words in a line with a comma, not a middle dot (`·`) or a bullet. In Arabic use the Arabic comma. A middle dot between roles or facts reads as machine-made.
- A date that can still move reads "Subject to change". It does not explain why.

## Arabic: formal Modern Standard Arabic

- Write formal Modern Standard Arabic, in the register of the SDAIA website (sdaia.gov.sa): complete sentences, passive and nominal forms where an official site uses them, no dialect, no slang, no chatty tone.
- SDAIA is "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)". "Under the supervision of" is "بإشراف". The lab is "مختبر الذكاء الاصطناعي الطبي المتخصص (سمايل)".
- Search the SDAIA site and other Saudi official sites for a term before you invent one, and use the term they use. Keep one Arabic term per thing across the site.
- Names of people stay in Latin script. Numbers and dates follow the page language (`formatDate`).
- Write the Arabic from the meaning of the English, not word by word. Read it next to the English: same facts, same status.

## Interface text, English and Arabic

- The Arabic has the same meaning as the English. It is written by a person who reads Arabic, not translated word by word and not machine-made. If you cannot check it, say so in the pull request.
- One name for one thing, in both languages. Pick "paper" or "submission", "attendee" or "participant", and keep it. The Arabic term is also one per thing.
- Buttons are verbs: "Register", "Download the program", "Submit a paper". Not "Click here". The Arabic is a verb too.
- Say what will happen, then what to do next. Errors say what went wrong and how to fix it. No blame.
- A section with nothing to show yet is left out, or says when to look again without a made-up date. No "coming soon" and no empty boxes.
- Headings use sentence case in English. Arabic has no case, so keep headings short.
- Numbers and dates: the same date in both languages. Write the month in words so nobody reads day and month the wrong way.
- Every text change is made in `src/content/en/<page>.ts` and `src/content/ar/<page>.ts` in the same commit, in the same place in both. Never type visible words in a component.

## Commit and pull request text

The steps and the template lines are in the `pull-request` skill.

- Subject: what changed, in the present tense, under 70 characters.
- Body: why, and how you checked it. Not a list of every file.

## Check before you finish

- [ ] Search for em dashes and en dashes: none
- [ ] None of the words in rule 3
- [ ] Every date, fee, name and number has a source
- [ ] The English and the Arabic say the same thing, and the Arabic is formal Modern Standard Arabic
- [ ] Nothing on a page names how the organizers work
- [ ] You read it aloud once and it sounds like a person
