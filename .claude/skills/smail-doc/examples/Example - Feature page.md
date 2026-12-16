# Conference website - Important dates

| | |
|---|---|
| **Status** | Example only: it shows every part of the look, on a real feature of the site |
| **Project** | SMAIL conference website |
| **Owner** | *one person* |
| **Last change** | 17 Dec 2026 |
| **Links** | [The site](https://conference.smail.org.sa) · page *Papers*, section Important dates |

*How to use this example: copy it, keep the shape, and change the words. Every line in italics is guidance for the owner, so replace it or delete it.*

## 1. Why

### 1.1 The visitor's question

A researcher wants to know **when things happen**: when the call opens, when to submit, when the conference is. The committee has not fixed every date yet, so the page must say what is planned and what is still TBA.

### 1.2 What the page shows

| Milestone | Window | Status |
|---|---|---|
| Call for Papers opens | Oct to Dec 2026 | Planned |
| Paper submission deadline | TBA | TBA |
| Review, decisions and rebuttals | Dec 2026 to Jan 2027 | Planned |
| Camera-ready and final program | Dec 2026 to Jan 2027 | Planned |
| Conference | 1-2 Feb 2027 | Proposed |

*Source: the dates in `src/content/dates.json`. The conference dates are proposed, pending final committee approval.*

## 2. What it does

**The dates table**

- Five rows, one per milestone, with a window and a status.
- Every row says Planned, TBA or Proposed.
  - No row shows a date as final.
  - The submission deadline stays TBA until the committee confirms it.
- The same table exists in English and Arabic.

Done means:

- [ ] Every row says Planned, TBA or Proposed. No date is written as final.
- [ ] The Arabic table says the same as the English table.
- [x] The countdown says "Countdown to the proposed opening".

> [!warning] Not decided yet
> The exact submission deadline. **Open:** the owner answers it once the committee confirms it.

<!-- page break -->

## 3. How to check it

1. Run `make dev` and open the site in a browser.
2. Scroll to Important Dates and read each row.
3. Press the language button and check the Arabic table.

A command goes in a code box, so it keeps its shape:

```
make dev
make check
```

`src/content/dates.json` in a line is code. *A muted italic line is a note or a source.*

## 4. العربية

### 4.1 المواعيد المهمة

الجدول الزمني الاسترشادي للجنة. المواعيد النهائية الدقيقة لم تُحدد بعد.

| المرحلة | الإطار الزمني | الحالة |
|---|---|---|
| فتح باب الدعوة لتقديم الأبحاث | أكتوبر إلى ديسمبر ٢٠٢٦ | مخطط |
| الموعد النهائي لتقديم الأوراق | لم يُحدد بعد | لم يُحدد |
| انعقاد المؤتمر | ١ إلى ٢ فبراير ٢٠٢٧ | مقترح |

> [!warning] تنبيه
> التاريخ مقترح، بانتظار الاعتماد النهائي من اللجنة.
