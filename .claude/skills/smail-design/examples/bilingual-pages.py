"""Arabic and mixed English/Arabic pages, in the SMAIL look. 3 slides.

Page 1 is Arabic (dir="rtl", mirrored layout). Page 2 is English with an Arabic name inside a
line. Page 3 is Arabic with an English word and a URL inside a line. The Arabic text is the
text of the site (src/content/en/ and src/content/ar/), so the two versions say the same thing.

To make the whole deck Arabic, set LANG = "ar" and write every page in Arabic. A page can still
override it with lang="en". Page numbers stay in Western digits.

  python3 <skill folder>/build.py <skill folder>/examples/bilingual-pages.py
"""
import os
import tempfile

from parts import *

FORMAT = "slides"
LANG = "en"  # the default for pages that do not set lang
TITLE = "SMAIL conference - Arabic and bilingual pages"
OUT_PDF = os.path.join(tempfile.gettempdir(), "smail-conference-bilingual.pdf")

PAGES = [
    cover("مؤتمر سمايل الأول · مقترح ١ إلى ٢ فبراير ٢٠٢٧",
          "أبحاث الذكاء الاصطناعي الطبي في السعودية",
          "مؤتمر علمي مدته يومان لأبحاث الذكاء الاصطناعي الطبي، محكّم علميًا، وينعقد برعاية SDAIA.",
          facts=[("٢", "أيام المؤتمر"), ("٧", "المحاور العلمية"), ("٢٠٠", "المشاركون المستهدفون"), ("٤", "أنواع الأوراق")],
          left="التواريخ مقترحة، بانتظار الاعتماد النهائي من اللجنة", right=ltr("conference.smail.org.sa"),
          lang="ar"),

    page("Mixed · English page", "Arabic and English on one page",
         cards([
             dict(t="Page direction", d="Each page has its own <code>dir</code>. An Arabic page mirrors: the logo, the cards and the arrows."),
             dict(t="A name inside a line", d=f"The site says {ar('مؤتمر سمايل الأول')} in Arabic. Use <code>ar()</code> for a piece like this."),
             dict(t="Numbers and URLs", d="Use <code>ltr()</code> so they keep their order inside an Arabic line."),
         ]),
         rule("<b>One idea per page.</b> Write each language on its own page when you can."),
         small("Example only. The words are about the tool, not about the conference."),
         lang="en"),

    page("الأثر المتوقع", "لماذا يهم هذا المؤتمر",
         cards([
             dict(n="١", t="منصة نشر حقيقية", d="تجربة مراجعة ونشر علمي حقيقية للباحثين الناشئين والطلاب."),
             dict(n="٢", t="جسر بين الأكاديميا والقطاع الصحي", d="يربط الجامعات بوزارة الصحة والمستشفيات وشركات التقنية الصحية السعودية."),
             dict(n="٣", t="منسجم مع رؤية ٢٠٣٠", d="يدعم التحول الرقمي الصحي في المملكة وتوطين قدرات الذكاء الاصطناعي."),
         ]),
         rule(f"<b>يتم التقديم عبر منصة {en('OpenReview')}.</b> المزيد على {ltr('conference.smail.org.sa')}."),
         small("المصدر: موقع المؤتمر."),
         lang="ar"),
]
