# Travelaxis content queue

The daily scheduled task ("Travelaxis – daily visit visa post") publishes the FIRST unticked item
below on each run, ticks it (`- [x]`), and adds the date and live URL under "Done notes". When every
item is ticked, the task goes back to choosing its own visit visa topics. Edit this list to add,
remove or reorder topics.

Rules for every item: more than 2,500 words (owner, 19 Dec 2026), from useful sourced detail and never filler; the first paragraph gives the direct answer; facts only
from official sources; no approval promises. Items marked (information-only) are free guides for
services Travelaxis does not sell and end with the "This Guide Is Free Information" box.

Posting rhythm (owner, 16 Dec 2026): one item every day. From item 15 the queue alternates a blog post (or post update) with a page guide, so the thin country pages get full guides while posts continue.

Country pages without a guide are noindex and out of the sitemap (19 Dec 2026); a page becomes indexable automatically when its guide is added.

Keyword difficulty (owner, 19 Dec 2026, the same rule on all his websites): aim for a MAIN keyword
with a keyword difficulty under 30, easiest first. A keyword rated 30 to 39 is allowed only when
the owner gives a measured number for it (Ahrefs); never 40 or above. Without a measured number,
the estimate must be clearly under 30. The queue keywords have search-volume and competition notes but no difficulty
number, so before writing a new "Blog post" item, look at the first page of Google results for the
item's keyword. If it is mostly embassies, visa centres (VFS, TLScontact, BLS) and big publishers
with a page on exactly that phrase, do not use the short phrase as the main keyword: use a longer
phrase of 4 or more words built from it and confirmed with Google autocomplete (for example
"Schengen visa from Dubai for Pakistani passport holders"), put that in the title, metaTitle,
first sentence and one heading, and keep the item's short keyword as a secondary keyword. In the
report, give the main keyword used and the difficulty estimate with a one-line reason. "Post
update" items keep the keyword their page already ranks for.

Title length (owner, 20 Dec 2026, the same rule on all his websites): the whole browser title,
brand included, is about 65 characters at most. " | Travelaxis" adds 13, so write `metaTitle` at
45 to 52 characters, keyword first. A longer metaTitle is shown without the brand, and nothing
over 65 is allowed. Count the characters with a script before pushing.

Skipped items (owner, 22 Dec 2026): if an item cannot be written honestly (already covered, or
the official sources cannot be opened), tick it with a one-line "(skipped <date>: reason)" note
and write the NEXT unticked item the same day. A run never ends with no post unless no item can
be verified.

"Post update" items improve a page that already ranks: keep the slug, keep what already works, and
add what is missing. Never publish a second page for the same keyword.

SEO for 2027 and length (owner, 23 Dec 2026, the same rule on all his websites): every post, post update, page guide and service page guide has MORE than 2,500 words of reader-facing text and is written for 2027 search, including AI search: the direct answer first, question-style headings, a "Key facts" list in which every line can be quoted on its own, numbered steps, at least five links to official sources opened that run, a visible "last updated" line, 6 to 8 FAQs, and internal links to the matching hub page and related posts. Where a title uses a year, use 2027 from now on. Keep every fee and rule dated "as of <Month Year>" from the official page, and never call a figure a 2027 figure unless the official source says it applies in 2027. Never pad: if the official facts cannot support more than 2,500 useful words, follow the skipped-items rule.

Service page guides (owner, 23 Dec 2026): an item written as "Page guide `service-...`" is the long guide for a /services/ page. It is an entry in lib/data/visit-visa-guides.ts like any other page guide, under the key in the item, and it shows on the page named in the item, above that page's FAQ. Its metaTitle and metaDescription become that page's title and description, so follow the title rule. It explains the SERVICE: who it is for, which visa routes Travelaxis helps with and which it does not, how the work goes step by step, what the client gives and what Travelaxis prepares, official government fees (from official pages only) kept separate from any service charge, official timelines, mistakes in self-prepared files, when a reader can simply apply directly, and the Dubai (Al Qusais) and Lahore (DHA Phase 8) offices. Never invent a Travelaxis price, staff, licence or success rate; never promise approval. It must not repeat the matching /visit-visa/ page guide or blog post: link to them. Choose a long-tail service keyword (for example "UK visit visa consultant in Pakistan") after checking Google autocomplete and that no existing page targets it. The seven main /visit-visa/ pages (uae, uk, usa, schengen, canada, australia and the pillar) keep the title and description written in their page files; their guides add the long content only.

## Queue

### Site-wide upgrade to more than 2,500 words (owner, 23 Dec 2026: these come first)
Audit of 23 Dec 2026: these pages and posts are shorter than the owner's rule. Pages first, then posts, shortest first. For every "Post update" here: keep the slug, the original date, the cta and the keyword the page already ranks for; keep what works; re-check every fact on official sources opened that run; improve the title, metaTitle and metaDescription by the title rule unless the item says they are frozen.

- [x] 99. Page guide `uae` (/visit-visa/uae/) — keyword: how to apply for Dubai visit visa from Pakistan. Hub guide for the site's main service page. Must not repeat the post dubai-visit-visa-from-pakistan (price and total cost): cover who can apply and through which route (airline, hotel, UAE-resident sponsor, licensed agency), visa types and durations from ICP / GDRFA pages opened this run, documents by applicant type (employee, business owner, housewife, student, family with children), the steps in order, processing times only where officially published, refusal reasons with fixes, and what to do after approval. Link to the price, bank statement, wife-and-kids, parents, relatives, status check, rejected and extension posts.
- [x] 27. Page guide `uk` (/visit-visa/uk/) — keyword: UK visit visa requirements Pakistan.
- [x] 5. Page guide `schengen` (/visit-visa/schengen/) — keyword: Schengen visa from Pakistan. Hub: which embassy or visa centre each country uses, the fee, the core documents, and links to every Schengen country post and page.
- [x] 100. Page guide `usa` (/visit-visa/usa/) — keyword: US B1/B2 visa from Pakistan. Process hub: the steps in order (DS-160, MRV fee, appointment, interview in Islamabad or Karachi, passport return) from travel.state.gov, the US Embassy in Pakistan and the official appointment site. Must not repeat the post usa-visa-from-pakistan; link to it and to every USA post that exists.
- [x] 101. Page guide `canada` (/visit-visa/canada/) — keyword: Canada visit visa from Pakistan requirements. Follow the CANADA RULE in full (Travelaxis is not an authorised Canadian immigration representative; say what its paid help is limited to). Requirements, IRCC fees and biometrics from canada.ca, how to apply online, processing times from IRCC's own tool. Link to the refusal reasons and super visa posts.
- [x] 31. Page guide `australia` (/visit-visa/australia/) — keyword: Australia visitor visa subclass 600 from Pakistan. Link to the existing Australia visit visa post.
- [x] 41. Page guide `pillar` (/visit-visa/) — keyword: visit visa from Pakistan.
- [x] 102. Page guide `service-uk` (/services/uk-visa-from-pakistan/) — service page guide for UK visit visa documentation help from Pakistan. Official facts from gov.uk only. Link to /visit-visa/uk/ and the UK fee, bank balance, refusal and sponsor letter posts.
- [x] 103. Page guide `service-usa` (/services/usa-visa-from-pakistan/) — service page guide for US B1/B2 visitor visa documentation help from Pakistan (DS-160 review, interview preparation). Keep the page's existing scope note: no H-1B, family-based or Diversity Visa work. Link to /visit-visa/usa/ and the USA posts.
- [x] 104. Page guide `service-australia` (/services/australia-visa-from-pakistan/) — service page guide for Australia visitor visa (subclass 600) documentation help from Pakistan. Official facts from immi.homeaffairs.gov.au only. Link to /visit-visa/australia/ and the Australia visit visa post.
- [x] 105. Page guide `service-germany` (/services/germany-visa-from-pakistan/) — service page guide for Germany and Schengen visit visa documentation help from Pakistan. Official facts from the German missions in Pakistan and the European Commission. Link to /visit-visa/schengen/ and the Germany family visit and Schengen rejection posts.
- [ ] 106. Page guide `service-international` (/services/international-visas/) — service page guide for visit visa documentation for UAE residents travelling abroad (Schengen, UK, USA, Saudi Arabia, Asia). Which visa centre or portal each main destination uses in the UAE, from official pages only. Must not repeat schengen-visa-from-dubai: link to it and to each "from Dubai" post that exists.
- [ ] 107. Page guide `service-overview` (/services/) — service page guide for the services overview: what Travelaxis offers (visit visa documentation) and what it no longer offers, the destinations covered, how a file is prepared from first message to submission, and how to choose the right page on the site. Link to every live service and /visit-visa/ hub page.
- [ ] 108. Post update `uae-visa-photo-size-requirements` — keyword: UAE visa photo size. Now about 740 words. Official photo specifications from ICP / GDRFA / u.ae pages opened this run, for visit visa, Emirates ID and passport-style photos, with common rejection reasons and how to take the photo at home.
- [ ] 109. Post update `eu-entry-exit-system-ees-pakistan-travelers` — keyword: EU Entry/Exit System (EES) for Pakistani travellers. Now about 940 words. Official EU sources only (travel-europe.europa.eu, European Commission); state clearly what is in force on the day of writing and what is still planned (ETIAS does not apply to visa-required nationals).
- [ ] 40. Post update `how-much-bank-balance-uk-visit-visa-pakistan` — keyword: UK visa bank statement requirements Pakistan.
- [ ] 110. Post update `cover-letter-for-visit-visa-sample-pakistan` — keyword: cover letter for visit visa sample. Now about 1,180 words. Keep the free sample; add separate short samples for an employee, a business owner, a housewife and a student, what each embassy's official checklist says about the letter, and mistakes to avoid.
- [ ] 96. Post update `dubai-visit-visa-status-check-pakistan` — keyword: UAE visa status check (10K–100K searches a month in the UAE). Keep the slug and what already works; make "UAE visa status check" the main keyword in the title and intro and cover both ICP (icp.gov.ae, all emirates) and GDRFA Dubai (gdrfad.gov.ae) checks by passport number, what each status means, and what to do next. If the post check-uae-visa-ban-travel-ban-passport-number-2026 exists, link to it and do not repeat its ban content. Link to /visit-visa/uae/.
- [ ] 111. Post update `bringing-medicines-to-dubai-from-pakistan` — keyword: bringing medicines to Dubai from Pakistan. Now about 1,300 words. Official UAE sources only (the Emirates Drug Establishment / MOHAP permit pages, u.ae, Dubai Customs).
- [ ] 112. Post update `uae-visa-ban-status-check-guide` — keyword: UAE visa ban check. Now about 1,370 words. Must not repeat dubai-visit-visa-status-check-pakistan (application status): this post is about checking for a ban, an absconding report or an overstay record on official channels, and what each means. Link to the status check and rejected posts.
- [ ] 113. Post update `canada-visitor-visa-refusal-reasons-pakistani-applicants` — keyword: Canada visitor visa refusal reasons. Now about 1,390 words. CANADA RULE applies; keep its cta.
- [ ] 54. Post update `dubai-visit-visa-wife-kids-pakistan` — keyword: Dubai family visit visa from Pakistan.
- [ ] 114. Post update `dubai-visit-visa-rejected-pakistan` — keyword: Dubai visit visa rejected. Now about 1,450 words.
- [ ] 115. Post update `dubai-visit-visa-for-parents-pakistan` — keyword: Dubai visit visa for parents from Pakistan. Now about 1,470 words.
- [ ] 116. Post update `lahore-to-dubai-trip-cost-pkr` — keyword: Lahore to Dubai trip cost in PKR. Now about 1,520 words. Refresh every price with its source and date; label estimates as approximate.
- [ ] 117. Post update `paraguay-visa-for-pakistani` — keyword: Paraguay visa for Pakistani. Now about 1,580 words. Official Paraguayan government sources only.
- [ ] 118. Post update `dubai-visit-visa-bank-statement-pakistan` — keyword: Dubai visit visa bank statement. Now about 1,590 words. If this is written before 15 Jan 2027 it is BODY ONLY: do not change the title, metaTitle or metaDescription (frozen until 15 Jan 2027).
- [ ] 119. Post update `france-visa-appointment-tlscontact-pakistan` — keyword: France visa appointment in Pakistan. Now about 1,600 words.
- [ ] 120. Post update `urgent-gdrfa-document-approval-guide` — keyword: urgent GDRFA approval. Now about 1,630 words. Only what GDRFA Dubai's own service pages say can be expedited; no promise of speed.
- [ ] 121. Post update `fast-track-visa-document-verification-dubai` — keyword: visa document verification in Dubai. Now about 1,640 words. Must not repeat item 120; link to it.
- [ ] 122. Post update `uae-visa-process-guide` — keyword: UAE visa process. Now about 1,700 words. Overview of the visit visa process from ICP / GDRFA / u.ae; other visa types are mentioned as information only, with a link to the official page.
- [ ] 123. Post update `turkey-e-visa-for-pakistani-with-uk-us-schengen-visa` — keyword: Turkey e-Visa for Pakistani. Now about 1,730 words. Shorten the metaTitle to the title rule.
- [ ] 124. Post update `family-sponsorship-income-requirements-uae` (information-only in tone) — keyword: UAE family visa income requirement. Now about 1,740 words. Travelaxis does not sell family residence visas: never say or imply it does. Keep a different angle from uae-family-visa-from-pakistan (item 132) and link to it.
- [ ] 125. Post update `uk-visit-visa-refusal-reasons-pakistani-applicants` — keyword: UK visit visa refusal reasons. Now about 1,750 words.
- [ ] 126. Post update `malaysia-visit-visa-for-pakistani-in-dubai-uae` — keyword: Malaysia visit visa for Pakistani in Dubai. Now about 1,750 words. Shorten the metaTitle to the title rule.
- [ ] 127. Post update `schengen-visa-rejection-reasons-pakistani-applicants` — keyword: Schengen visa rejection reasons. Now about 1,820 words. Bring the metaDescription under 155 characters.
- [ ] 128. Post update `bank-statement-5-year-multiple-entry-visa-uae-guide` — keyword: UAE 5-year multiple entry visa bank statement. Now about 1,830 words.
- [ ] 129. Post update `dubai-visit-visa-new-year-from-pakistan` — keyword: Dubai visit visa for New Year from Pakistan. Now about 2,020 words. Make it evergreen: when to apply each year for December and New Year travel, without dates that are already past.
- [ ] 130. Post update `vietnam-e-visa-for-pakistani-citizens` — keyword: Vietnam e-visa for Pakistani. Now about 2,120 words. Shorten the metaTitle to the title rule.
- [ ] 131. Post update `ireland-visit-visa-from-pakistan-requirements` — keyword: Ireland visit visa from Pakistan. Now about 2,210 words.
- [ ] 132. Post update `uae-family-visa-from-pakistan` (information-only in tone) — keyword: UAE family visa from Pakistan. Now about 2,230 words. Travelaxis does not sell family residence visas: never say or imply it does. Focus on what applicants in Pakistan prepare (attestation order, documents); link to item 124's post.
- [ ] 14. Post update `usa-visa-from-pakistan` — keyword: USA visit visa from Pakistan (searches up sharply; strong competition, so make it the most complete answer). Link to /visit-visa/usa/.
- [ ] 133. Post update `canada-super-visa-for-parents-from-pakistan` — keyword: Canada super visa for parents from Pakistan. Now about 2,260 words. CANADA RULE applies; keep its cta. Shorten the metaTitle to the title rule.
- [ ] 134. Post update `uk-visit-visa-fee-processing-time-pakistan` — keyword: UK visit visa fee from Pakistan in PKR. Now about 2,350 words (updated 18 Dec 2026 under the old length rule). Add what is missing to pass 2,500 words; keep the fee and the PKR figure in the title, and re-check both.
- [ ] 135. Post update `dubainow-dubai-ai-visit-visa-pakistan` — keyword: DubaiNow app on a visit visa. Now about 2,360 words. Shorten the metaTitle to the title rule.
- [ ] 136. Post update `finland-visit-visa-from-pakistan-requirements` — keyword: Finland visit visa requirements from Pakistan. Now about 2,390 words. The page guide at /visit-visa/finland/ (22 Dec 2026) covers the same country: give this post a different angle (documents and requirements in depth) and link the two to each other.
- [ ] 137. Post update `japan-visit-visa-from-pakistan-requirements-2026` — keyword: Japan visit visa from Pakistan. Now about 2,430 words. Shorten the metaTitle to the title rule.
- [ ] 138. Post update `south-korea-family-visit-visa-from-pakistan` — keyword: South Korea family visit visa from Pakistan. Now about 2,440 words. Shorten the metaTitle to the title rule.
- [ ] 139. Post update `norway-visit-visa-from-pakistan-requirements` — keyword: Norway visit visa from Pakistan. Now about 2,440 words.
- [ ] 140. Post update `visa-typing-center-jlt-dubai-guide` — keyword: visa typing centre near JLT Dubai. Now about 2,470 words. Describe only services Travelaxis really offers (visit visa documentation); government typing and Amer services are explained as information with official links.

### Top keywords (Dec 2026 research: 1K–10K searches a month, low competition)
- [x] 1. Post update `dubai-visit-visa-from-pakistan` — keyword: Dubai visit visa price in Pakistan. Official UAE visa fees (ICP / GDRFA) in AED with an approximate PKR figure (state the exchange rate's source and date), 30-day vs 60-day, and what else makes up the total cost (insurance, return ticket, hotel). Never state an agent's or Travelaxis's own price unless the site already states it. Link to /visit-visa/uae/.
- [x] 2. Post update `uk-visit-visa-fee-processing-time-pakistan` — keyword: UK visit visa fee from Pakistan 2026 in PKR. SEO audit 16 Dec 2026: ranks 15 for "uk visit visa fee from pakistan" and 17 for "uk visit visa fee" (1.3K searches) — closest to page one. Put the official fee, a PKR figure and "2026" in the title and intro; refresh every figure.
- [x] 3. Post update `new-zealand-visit-visa-from-pakistan-requirements` — keyword: New Zealand visit visa from Pakistan. Already ranks around position 10: keep the structure, and make sure "fee" and "requirements" each have their own clear heading.

### Pages that already get impressions (19 Dec 2026: these come first)
- [x] 74. Page guide `lithuania` (/visit-visa/lithuania/) — keyword: Lithuania visa from Pakistan. The page already ranks around position 8–10 with about 315 impressions in 90 days (Search Console, 19 Dec 2026) but has only the thin template: write the full guide. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Lithuania posts.
- [x] 16. Post update `visit-visa-relatives-uae-guide` — keyword: UAE visit visa for relatives from Pakistan. Full rewrite: answer-first intro, numbered steps, documents list, 6–8 FAQs. The page fell from position 21 to 29 (19 Dec 2026).
- [x] 57. (skipped 22 Dec 2026: already covered by ireland-visit-visa-from-pakistan-requirements; see note below) Page guide `ireland` (/visit-visa/ireland/) — keyword: Ireland visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Ireland posts.
- [x] 98. Post update `uae-work-visa-age-limit` (BODY ONLY, information-only) — keyword: UAE work visa age limit. The page is the site's biggest (about 1,700 impressions a week, position 6.7) and more than ten question variants sit at positions 7–10 with no clicks: "dubai age limit for work visa", "age limit to work in uae", "dubai work visa age limit", "uae age limit for work visa", "uae employment visa age limit", "maximum age limit for uae employment visa", "maximum age limit for dubai work visa", "maximum age limit to work in uae", "dubai job age limit", "dubai work age limit", "dubai work visa age limit for pakistani". Expand the body so each of these questions has a clear question-style heading or FAQ with a direct answer first, verified only on official UAE sources opened that run (MOHRE, u.ae, ICP, GDRFA), including the minimum age, the over-60 rules and what applies to Pakistani applicants. Keep everything that already works. DO NOT change the title, metaTitle, metaDescription, slug, date or cta (frozen until 15 Jan 2027). Set dateModifiedIso to today. Keep the information-only cta and never say Travelaxis offers work visas.
- [x] 63. (skipped 22 Dec 2026: official Moroccan sources could not be opened; see note below) Page guide `morocco` (/visit-visa/morocco/) — keyword: Morocco visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Morocco posts.
- [x] 23. Page guide `qatar` (/visit-visa/qatar/) — keyword: Qatar visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Qatar posts.
- [x] 72. Page guide `estonia` (/visit-visa/estonia/) — keyword: Estonia visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Estonia posts.
- [x] 55. Page guide `finland` (/visit-visa/finland/) — keyword: Finland visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Finland posts.
- [x] 61. (skipped 22 Dec 2026: official Cyprus sources could not be opened; see note below) Page guide `cyprus` (/visit-visa/cyprus/) — keyword: Cyprus visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Cyprus posts.
- [x] 65. (skipped 22 Dec 2026: official sources do not say where Pakistan residents apply; see note below) Page guide `croatia` (/visit-visa/croatia/) — keyword: Croatia visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Croatia posts.
- [x] 37. (skipped 22 Dec 2026: official tourist rules could not be confirmed; see note below) Page guide `south-korea` (/visit-visa/south-korea/) — keyword: South Korea visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing South Korea posts.
- [x] 39. (skipped 22 Dec 2026: already covered by belgium-visit-visa-from-pakistan-requirements; see note below) Page guide `belgium` (/visit-visa/belgium/) — keyword: Belgium visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Belgium posts.
- [x] 53. (skipped 22 Dec 2026: already covered by denmark-visit-visa-from-pakistan-requirements; see note below) Page guide `denmark` (/visit-visa/denmark/) — keyword: Denmark visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Denmark posts.
- [x] 29. (skipped 22 Dec 2026: already covered by china-family-visit-visa-from-pakistan; see note below) Page guide `china` (/visit-visa/china/) — keyword: China visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing China posts.

### UAE residents (Dec 2026 research, Keyword Planner UAE: low competition)
Owner, 19 Dec 2026: new posts come first. Items 80 to 86 are the posts for 20 to 26 December 2026, one
every day. Europe from Dubai is ordered by how many visas UAE residents really apply for.
- [x] 80. Blog post — keyword: Schengen visa from Dubai (medium competition). For Pakistani passport holders living in the UAE: which visa centre each main Schengen country uses in Dubai and Abu Dhabi, documents, fee. Link to /visit-visa/schengen/. This is the hub for the country posts below: cover how to choose the right country, and link to each country post that is already live.
- [x] 81. Blog post — keyword: UAE visit visa extension (1K–10K). Who can extend inside the UAE, the official ICP / GDRFA process, documents and official fees. Link to /services/uae-visa-extension-renewal/ and /visit-visa/uae/.
- [x] 82. Blog post — keyword: Germany visa from Dubai (European Commission 2025 data: 40,555 applications lodged in the UAE, the most of any country). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, germany-family-visit-visa-from-pakistan and /visit-visa/germany/.
- [ ] 83. Blog post — keyword: UAE overstay fine 2026 (1K–10K). Official overstay fines and how to clear them for visit visa holders, only from ICP / GDRFA / u.ae pages opened this run. Link to /visit-visa/uae/.
- [ ] 84. Blog post — keyword: Spain visa from Dubai (European Commission 2025 data: 30,265 applications lodged in the UAE). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, spain-visit-visa-from-pakistan-requirements and /visit-visa/spain/.
- [ ] 85. Blog post — keyword: UK visit visa from Dubai (medium competition). For Pakistani passport holders living in the UAE. Link to /visit-visa/uk/.
- [ ] 86. Blog post — keyword: France visa from Dubai (European Commission 2025 data: 28,160 applications lodged in the UAE). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, france-visa-appointment-tlscontact-pakistan and /visit-visa/france/.
- [ ] 87. Blog post — keyword: Georgia visa for UAE residents (1K–10K). For Pakistani passport holders living in the UAE. Link to the matching /visit-visa/ country page if one exists, otherwise /visit-visa/.
- [ ] 88. Blog post — keyword: Italy visa from Dubai (European Commission 2025 data: 27,398 applications lodged in the UAE). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, italy-visit-visa-from-pakistan-requirements and /visit-visa/italy/.
- [ ] 89. Blog post — keyword: Turkey visa for UAE residents (1K–10K). Must not repeat item 10 or turkey-e-visa-for-pakistani-with-uk-us-schengen-visa; focus on applying while living in the UAE and link to both.
- [ ] 90. Blog post — keyword: Netherlands visa from Dubai (European Commission 2025 data: 31,634 applications lodged in the UAE). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, netherlands-family-visit-visa-from-pakistan and /visit-visa/netherlands/.
- [ ] 91. Blog post — keyword: Australia visa from Dubai (1K–10K). Link to /visit-visa/australia/.
- [ ] 92. Blog post — keyword: Switzerland visa from Dubai (European Commission 2025 data: 25,603 applications lodged in the UAE). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, switzerland-visit-visa-from-pakistan-requirements and /visit-visa/switzerland/.
- [ ] 93. Blog post — keyword: Armenia visa for UAE residents (1K–10K). For Pakistani passport holders living in the UAE. Link to the matching /visit-visa/ country page if one exists, otherwise /visit-visa/.
- [ ] 94. Blog post — keyword: Greece visa from Dubai (European Commission 2025 data: 13,587 applications lodged in the UAE). For UAE residents, with the Pakistani passport holder as the main reader: which visa centre and consulate handle it for Dubai, the northern emirates and Abu Dhabi, documents, fee in EUR and AED, UAE residence visa validity, NOC and salary certificate, processing time, steps, refusal reasons. Must not repeat the Schengen visa from Dubai post; link to it, greece-visit-visa-from-pakistan-requirements and /visit-visa/greece/.
- [ ] 95. Blog post — keyword: Japan visa from Dubai (1K–10K). For Pakistani passport holders living in the UAE. Must not repeat japan-visit-visa-from-pakistan-requirements-2026; focus on applying in the UAE and link to it.
- [ ] 97. Blog post — keyword: Pakistani passport renewal in Dubai (1K–10K). Steps through Pakistan's official online passport system and the Pakistan Consulate in Dubai, only from official Pakistani government pages opened this run. cta: { heading: "Planning a Trip After Your Passport Renewal?", text: "Travelaxis prepares visit visa documentation for Pakistani passport holders in Pakistan and the UAE.", label: "Get Visit Visa Help on WhatsApp", href: "/visit-visa/" } (match the exact cta field shape of existing posts).

### Pakistan keywords, continued
- [ ] 4. Blog post — keyword: Canada visit visa fee from Pakistan 2026 (the site already ranks about 11 for "canada embassy fees", so include a clear official fee table). Visitor visa fee plus the biometrics fee (CAD, approximate PKR). Travelaxis's Canada help is limited to translation, travel bookings and help using IRCC's online system: copy the cta from canada-visitor-visa-refusal-reasons-pakistani-applicants. Link to /visit-visa/canada/ and that post.
- [ ] 6. Post update `spain-visit-visa-from-pakistan-requirements` — keyword: Spain visit visa from Pakistan. Already ranks around position 7: improve carefully, don't restructure.
- [ ] 7. Post update `italy-visit-visa-from-pakistan-requirements` — keyword: Italy visit visa from Pakistan. Ranks around position 13.
- [ ] 8. Post update `portugal-visit-visa-from-pakistan-requirements` — keyword: Portugal visa from Pakistan (searches up sharply this year).
- [ ] 9. Page guide `germany` (/visit-visa/germany/) — keyword: Germany visit visa from Pakistan. Main Germany hub (the site ranks around position 60 today). Link to germany-family-visit-visa-from-pakistan and /services/germany-visa-from-pakistan/.
- [ ] 10. Page guide `turkey` (/visit-visa/turkey/) — keyword: Turkey visit visa for Pakistani. Link to turkey-e-visa-for-pakistani-with-uk-us-schengen-visa.
- [ ] 11. Page guide `malaysia` (/visit-visa/malaysia/) — keyword: Malaysia visit visa for Pakistani (applying from Pakistan). Link to malaysia-visit-visa-for-pakistani-in-dubai-uae.
- [ ] 12. Blog post — keyword: Thailand visit visa for Pakistani. Link to /visit-visa/asia/.
- [ ] 13. Blog post — keyword: Azerbaijan visa for Pakistani. Link to /visit-visa/asia/.

### Posts and page guides, alternating (thin country pages get full guides)
- [ ] 15. Page guide `france` (/visit-visa/france/) — keyword: France visit visa from Pakistan. Link to the France appointment (TLScontact) post.
- [ ] 17. Page guide `saudi-arabia` (/visit-visa/saudi-arabia/) — keyword: Saudi Arabia visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Saudi Arabia posts.
- [ ] 18. Post update `freelance-visa-uae-guide` (information-only) — keyword: freelance visa Dubai 2026. Full rewrite as a free guide.
- [ ] 19. Page guide `netherlands` (/visit-visa/netherlands/) — keyword: Netherlands visit visa from Pakistan. Link to the Netherlands family visit post.
- [x] 20. Blog post (information-only) — keyword: UAE job seeker visa vs visit visa for Pakistanis. Link to job-seeker-visa-from-pakistan and /visit-visa/uae/. (merged into 42)
- [ ] 21. Page guide `greece` (/visit-visa/greece/) — keyword: Greece visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Greece posts.
- [ ] 22. Blog post (information-only) — keyword: how to check UAE work permit status MOHRE.
- [ ] 24. Blog post (information-only) — keyword: UAE employment visa medical test for Pakistanis.
- [ ] 25. Page guide `switzerland` (/visit-visa/switzerland/) — keyword: Switzerland visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Switzerland posts.
- [x] 26. Blog post — keyword: extend Dubai visit visa inside UAE. Link to /services/uae-visa-extension-renewal/ and /visit-visa/uae/. (merged into 81)
- [ ] 28. Blog post — keyword: Dubai visit visa return ticket and hotel booking requirements. Link to /visit-visa/uae/.
- [ ] 30. Blog post — keyword: Schengen visa fee from Pakistan 2026. Link to /visit-visa/schengen/.
- [ ] 32. Blog post — keyword: USA visit visa fee from Pakistan 2026. Must not repeat usa-visa-from-pakistan; link to it and /visit-visa/usa/.
- [ ] 33. Page guide `japan` (/visit-visa/japan/) — keyword: Japan visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Japan posts.
- [ ] 34. Blog post — keyword: UK visit visa cover letter sample Pakistan. Link to /visit-visa/uk/ and cover-letter-for-visit-visa-sample-pakistan.
- [ ] 35. Page guide `austria` (/visit-visa/austria/) — keyword: Austria visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Austria posts.
- [ ] 36. Blog post — keyword: Schengen visa bank statement requirements Pakistan. Link to /visit-visa/schengen/.
- [ ] 38. Blog post — keyword: USA visa interview questions for Pakistanis. Link to /visit-visa/usa/.
- [ ] 42. Blog post — keyword: Schengen visa cover letter sample Pakistan. Link to /visit-visa/schengen/ and the general cover letter post.
- [ ] 43. Page guide `hungary` (/visit-visa/hungary/) — keyword: Hungary visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Hungary posts.
- [ ] 44. Blog post — keyword: USA B1 B2 visa documents checklist Pakistan. Link to /visit-visa/usa/.
- [ ] 45. Page guide `poland` (/visit-visa/poland/) — keyword: Poland visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Poland posts.
- [ ] 46. Blog post — keyword: UK family visit visa from Pakistan. Link to /visit-visa/uk/ and the UK sponsor letter post.
- [ ] 47. Page guide `czechia` (/visit-visa/czechia/) — keyword: Czech Republic visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Czech Republic posts.
- [ ] 48. Blog post — keyword: UAE visit visa documents checklist. Must not repeat dubai-visit-visa-from-pakistan. Link to /visit-visa/uae/.
- [ ] 49. Page guide `sweden` (/visit-visa/sweden/) — keyword: Sweden visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Sweden posts.
- [ ] 50. Blog post — keyword: DS-160 form guide Pakistan. Link to /visit-visa/usa/.
- [ ] 51. Page guide `norway` (/visit-visa/norway/) — keyword: Norway visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Norway posts.
- [ ] 52. Blog post — keyword: USA visa refusal reasons 214(b) Pakistan. Link to /visit-visa/usa/.
- [ ] 56. Blog post — keyword: Schengen travel insurance requirements Pakistan. Link to /visit-visa/schengen/.
- [ ] 58. Page guide `hong-kong` (/visit-visa/hong-kong/) — keyword: Hong Kong visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Hong Kong posts.
- [ ] 59. Page guide `vietnam` (/visit-visa/vietnam/) — keyword: Vietnam visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Vietnam posts.
- [ ] 60. Page guide `philippines` (/visit-visa/philippines/) — keyword: Philippines visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Philippines posts.
- [ ] 62. Page guide `south-africa` (/visit-visa/south-africa/) — keyword: South Africa visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing South Africa posts.
- [ ] 64. Page guide `malta` (/visit-visa/malta/) — keyword: Malta visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Malta posts.
- [ ] 66. Page guide `romania` (/visit-visa/romania/) — keyword: Romania visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Romania posts.
- [ ] 67. Page guide `bulgaria` (/visit-visa/bulgaria/) — keyword: Bulgaria visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Bulgaria posts.
- [ ] 68. Page guide `iceland` (/visit-visa/iceland/) — keyword: Iceland visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Iceland posts.
- [ ] 69. Page guide `luxembourg` (/visit-visa/luxembourg/) — keyword: Luxembourg visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Luxembourg posts.
- [ ] 70. Page guide `slovenia` (/visit-visa/slovenia/) — keyword: Slovenia visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Slovenia posts.
- [ ] 71. Page guide `slovakia` (/visit-visa/slovakia/) — keyword: Slovakia visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Slovakia posts.
- [ ] 73. Page guide `latvia` (/visit-visa/latvia/) — keyword: Latvia visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Latvia posts.
- [ ] 75. Page guide `liechtenstein` (/visit-visa/liechtenstein/) — keyword: Liechtenstein visit visa from Pakistan. Replaces the thin template text with a full guide: where Pakistanis apply, official fee, documents, processing time, step by step. Link to any existing Liechtenstein posts.
- [ ] 76. Page guide `spain` (/visit-visa/spain/) — Spain already has a ranking blog post for "Spain visit visa from Pakistan": do NOT target that keyword here. Use a different angle (appointment booking and visa centre, or fees and processing time) and link prominently to that post.
- [ ] 77. Page guide `italy` (/visit-visa/italy/) — Italy already has a ranking blog post for "Italy visit visa from Pakistan": do NOT target that keyword here. Use a different angle (appointment booking and visa centre, or fees and processing time) and link prominently to that post.
- [ ] 78. Page guide `portugal` (/visit-visa/portugal/) — Portugal already has a ranking blog post for "Portugal visit visa from Pakistan": do NOT target that keyword here. Use a different angle (appointment booking and visa centre, or fees and processing time) and link prominently to that post.
- [ ] 79. Page guide `new-zealand` (/visit-visa/new-zealand/) — New Zealand already has a ranking blog post for "New Zealand visit visa from Pakistan": do NOT target that keyword here. Use a different angle (appointment booking and visa centre, or fees and processing time) and link prominently to that post.

## Done notes

1. 2026-12-17 – https://travelaxis.me/blog/dubai-visit-visa-from-pakistan/
2. 2026-12-18 – https://travelaxis.me/blog/uk-visit-visa-fee-processing-time-pakistan/
3. 2026-12-19 – https://travelaxis.me/blog/new-zealand-visit-visa-from-pakistan-requirements/
74. 2026-12-20 – https://travelaxis.me/visit-visa/lithuania/
16. 2026-12-21 – https://travelaxis.me/blog/visit-visa-relatives-uae-guide/
57. skipped 2026-12-22 – the existing post ireland-visit-visa-from-pakistan-requirements already covers this keyword in full, and the Irish government's Pakistan pages publish no visa centre, PKR fee or deciding office to add a different 2,500-word guide without duplicating it. Suggest re-scoping item 57 to a different angle (e.g. Ireland visa from Dubai) or dropping it.
63. skipped 2026-12-22 – Morocco's official eVisa conditions (acces-maroc.ma) do not cover Pakistani passport holders living in Pakistan, and no official Moroccan page reachable this run publishes the embassy visa fee or processing time for applicants in Pakistan (only the honorary consulate in Karachi lists documents, with no fee). Pakistanis resident in the UAE (residence valid 180+ days) or holding a multiple-entry UK/US/Schengen visa are eligible for the eVisa, so a 'Morocco visa for UAE residents' angle may work once the fee can be confirmed.
23. 2026-12-22 – https://travelaxis.me/visit-visa/qatar/
98. 2026-12-22 – https://travelaxis.me/blog/uae-work-visa-age-limit/
72. 2026-12-22 – https://travelaxis.me/visit-visa/estonia/
55. 2026-12-22 – https://travelaxis.me/visit-visa/finland/
61. skipped 2026-12-22 – the Cyprus government pages for Pakistan residents (gov.cy, embassy in Tehran) and its visa requirement PDFs did not open, so where to apply, the fee and the documents could not be confirmed.
65. skipped 2026-12-22 – Croatia's foreign ministry pages do not say clearly which mission takes applications from residents of Pakistan, Pakistan is not on its visa centre list, and its own pages give two different fees (EUR 80 and EUR 90).
37. skipped 2026-12-22 – the readable Korean embassy pages for Pakistan have no tourist (C-3-9) document list and the fee notice dates from 2023; south-korea-family-visit-visa-from-pakistan already covers the family route.
39. skipped 2026-12-22 – the existing post already targets this keyword in full; a page guide would compete with it.
53. skipped 2026-12-22 – the existing post already targets this keyword; a page guide would compete with it.
29. skipped 2026-12-22 – the existing post already targets 'china visit visa from pakistan' and covers the L, Q2 and S2 visas, fees and the UAE route.
80. 2026-12-22 – https://travelaxis.me/blog/schengen-visa-from-dubai/
81. 2026-12-23 – https://travelaxis.me/blog/uae-visit-visa-extension/
82. 2026-12-23 – https://travelaxis.me/blog/germany-visa-from-dubai/
99. 2026-12-23 – https://travelaxis.me/visit-visa/uae/
27. 2026-12-24 – https://travelaxis.me/visit-visa/uk/
5. 2026-12-25 – https://travelaxis.me/visit-visa/schengen/
100. 2026-12-26 – https://travelaxis.me/visit-visa/usa/
101. 2026-12-27 – https://travelaxis.me/visit-visa/canada/
31. 2026-12-28 – https://travelaxis.me/visit-visa/australia/
41. 2026-12-29 – https://travelaxis.me/visit-visa/
102. 2026-12-30 – https://travelaxis.me/services/uk-visa-from-pakistan/
103. 2026-12-31 – https://travelaxis.me/services/usa-visa-from-pakistan/
104. 2027-01-01 – https://travelaxis.me/services/australia-visa-from-pakistan/
105. 2027-01-02 – https://travelaxis.me/services/germany-visa-from-pakistan/
