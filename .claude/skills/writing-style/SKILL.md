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
11. **Facts come from the owner or the program source.** Dates, fees, deadlines, speakers and sponsors are never invented, guessed or copied from another conference. Dates stay "proposed" until the committee confirms. If a fact is missing, write "to be announced" and tell the owner.

## Interface text, English and Arabic

- The Arabic has the same meaning as the English. It is written by a person who reads Arabic, not translated word by word and not machine-made. If you cannot check it, say so in the pull request.
- One name for one thing, in both languages. Pick "paper" or "submission", "attendee" or "participant", and keep it. The Arabic term is also one per thing.
- Buttons are verbs: "Register", "Download the program", "Submit a paper". Not "Click here". The Arabic is a verb too.
- Say what will happen, then what to do next. Errors say what went wrong and how to fix it. No blame.
- Empty or "coming soon" sections say why and when to check back, without a made-up date.
- Headings use sentence case in English. Arabic has no case, so keep headings short.
- Numbers and dates: the same date in both languages. Write the month in words so nobody reads day and month the wrong way.
- Every text change touches the page and its file in `assets/js/strings/` in the same commit. The English in the page equals the English string, and the Arabic is in the same file.

## Commit and pull request text

The steps and the template lines are in the `pull-request` skill.

- Subject: what changed, in the present tense, under 70 characters.
- Body: why, and how you checked it. Not a list of every file.

## Check before you finish

- [ ] Search for em dashes and en dashes: none
- [ ] None of the words in rule 3
- [ ] Every date, fee, name and number has a source
- [ ] The English and the Arabic say the same thing
- [ ] You read it aloud once and it sounds like a person
