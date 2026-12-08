# Copy brief

For the Kurdish (Sorani) and Arabic writers. The owner sends this to them.

## The job

Write the website text for **Uplink Studio**, a small software and network/CCTV studio in Slemani and Erbil.

- **Goal:** a business owner reads the site, trusts us, and messages us on WhatsApp or calls. Every line should push toward that.
- **Reader:** owners and managers of factories, restaurants, clinics, shops, schools, real estate and hotels in Slemani and Erbil. Busy, practical, reading on a phone.
- **Kurdish is written first**, by a native writer, **not translated from English**. Arabic is written by a native Arabic writer. English comes last, from the Kurdish.

## Tone

- Confident, direct, local. Short sentences.
- Talk about **their** business problem, not our technology.
- Plain words. No buzzwords ("digital transformation", "solutions provider", "cutting-edge").
- **No invented numbers, no fake testimonials, no client names without written permission.** If a fact is missing, write `[PLACEHOLDER: what is missing]`.
- Kurdish: standard Sorani spelling, Kurdish letters (ک ی ە ڕ ڵ ۆ ێ), not Arabic look-alikes (ك ي ة).
- Numbers are always written 0–9 (the site enforces this).

## Rules for headlines

- Each language gets **its own headline**. Don't copy the English sentence structure; write what sounds natural.
- Keep to the word limits below. Big headlines are 40–100 px tall, and on a phone (390 px wide) a long word breaks the layout.
- Where a headline has an **accent part** (shown in violet), mark it like this: `<accent>word</accent>` or `<em>sentence</em>`.
- The hero headline is two short lines: "We build it." / "We **connect** it."

## What exists now

The site has a **draft** in all three languages so we could check the right-to-left layout. **The Kurdish and Arabic drafts are not final**: please replace them. You can see them live on the preview site and in:

- `messages/ckb.json`, `messages/ar.json`, `messages/en.json`: interface text (table below)
- `src/content/*.ts`: business types, steps, services, facts, projects
- `src/content/work/*.mdx`, `src/content/privacy.*.mdx`: longer text

A spreadsheet with one row per slot and a column per language is fine; we'll move it into the files.

## Facts we still need from the owner

- WhatsApp number, phone number, email
- Which clients can be named (written permission), and what the Jiyan systems do
- Name and one line for "our own app"
- The network/CCTV project: client (or anonymous) and what we did
- The support offer (what "we stay with you" means)
- Better words for the four floating pills on the phone hero: Factory, Restaurant, CCTV, Your idea

## Content lists (src/content)

| List | Items | Per item | Limit |
| --- | --- | --- | --- |
| Business types (picker) | 7 | label, the problem (1 sentence), 4 things we build, WhatsApp message | label 3 words, problem 12 words, each build 4 words |
| Process steps | 4 | title, one line | title 2 words, line 14 words |
| Services | 7 | title, one line | title 4 words, line 14 words |
| Facts | 3 | title, one line | title 4 words |
| Project cards | 4 | label, client, one-line summary | summary 25 words |
| Demo orders | 6 | table, items | local dishes, short |

## Every interface slot (messages)

English draft shown. Write each in Kurdish and Arabic.

| Key | English draft | Limit |
| --- | --- | --- |
| `Meta.title` | Uplink Studio · Software, networks and cameras | 60 characters |
| `Meta.description` | Tailored software, networks and cameras for businesses in Slemani and Erbil. | 155 characters |
| `Nav.label` | Main | keep it as short as the English |
| `Nav.home` | home | keep it as short as the English |
| `Nav.solutions` | Solutions | 1–2 words |
| `Nav.process` | Process | 1–2 words |
| `Nav.work` | Work | 1–2 words |
| `Nav.services` | Services | 1–2 words |
| `Nav.talk` | Let's talk | 3 words |
| `Nav.menuOpen` | Open menu | keep it as short as the English |
| `Nav.menuClose` | Close menu | keep it as short as the English |
| `Nav.skip` | Skip to content | keep it as short as the English |
| `Nav.language` | Language | keep it as short as the English |
| `Hero.eyebrow` | Tailored software & networks | 4 words |
| `Hero.line1` | We build it. | 3 words |
| `Hero.line2` | We <accent>connect</accent> it. | 3 words, one accent word |
| `Hero.lead` | No templates. No copy-paste. We study how <b>your</b> business works, then build the software, network and cameras around it. | 30 words |
| `Hero.cta` | Tell us your problem | 4 words |
| `Hero.secondary` | See what we can build | 5 words |
| `Live.title` | Live system | keep it as short as the English |
| `Live.new` | New | keep it as short as the English |
| `Live.cooking` | Cooking | keep it as short as the English |
| `Live.ready` | Ready | keep it as short as the English |
| `Tickers.row1` | Factory systems ✦ Restaurant systems ✦ Clinic systems ✦ Shop & stock ✦ School systems ✦ Mobile apps ✦ Websites ✦ | keep it as short as the English |
| `Tickers.row2` | Networking ✦ Wi-Fi ✦ CCTV ✦ 360° virtual tours ✦ Desktop apps ✦ Custom dashboards ✦ Support ✦ | keep it as short as the English |
| `Kinetic.tailored` | Tailored | 1–2 words |
| `Kinetic.notTemplated` | Not templated | 2–3 words |
| `Solutions.title` | Every business is different. <em>Your software should be too.</em> | 10 words, second sentence is the accent |
| `Solutions.lead` | Pick your type of business and see what we can build for you. | keep it as short as the English |
| `Solutions.tablist` | Type of business | keep it as short as the English |
| `Solutions.problem` | The problem | keep it as short as the English |
| `Solutions.build` | What we build for you | keep it as short as the English |
| `Solutions.next` | Your business could be next | keep it as short as the English |
| `Solutions.ask` | Ask on WhatsApp | keep it as short as the English |
| `Process.title` | How we tailor it | 5 words |
| `Work.title1` | Built for them. | 4 words |
| `Work.title2` | Next, for you. | 4 words |
| `Work.lead` | Each of these started as one business with one problem. Each got its own system. | keep it as short as the English |
| `Work.screenshot` | [PLACEHOLDER: screenshot] | keep it as short as the English |
| `Work.photo` | [PLACEHOLDER: install photo] | keep it as short as the English |
| `Work.more` | Read more | keep it as short as the English |
| `Services.title` | Everything, one team | 4 words |
| `Services.build` | We build it | keep it as short as the English |
| `Services.connect` | We connect it | keep it as short as the English |
| `Contact.title1` | Got a problem? | 3 words |
| `Contact.title2` | We'll build the fix. | 5 words |
| `Contact.lead` | Tell us how your business works today. We'll show you what it could look like. | keep it as short as the English |
| `Contact.whatsapp` | Message us on WhatsApp | keep it as short as the English |
| `Contact.call` | Call us | keep it as short as the English |
| `Contact.whatsappMessage` | Hi, I'd like to talk about my business. | keep it as short as the English |
| `Form.title` | Or fill in the form | keep it as short as the English |
| `Form.name` | Name | keep it as short as the English |
| `Form.phone` | Phone / WhatsApp | keep it as short as the English |
| `Form.business` | Type of business | keep it as short as the English |
| `Form.choose` | Choose | keep it as short as the English |
| `Form.need` | What do you need? | keep it as short as the English |
| `Form.needHint` | Keep it short, up to 500 characters. | keep it as short as the English |
| `Form.city` | City | keep it as short as the English |
| `Form.optional` | optional | keep it as short as the English |
| `Form.cityOther` | Other | keep it as short as the English |
| `Form.submit` | Send | keep it as short as the English |
| `Form.soon` | The form goes live soon. Until then, message us on WhatsApp. | keep it as short as the English |
| `Footer.rights` | © {year} Uplink Studio | keep it as short as the English |
| `Footer.tagline` | We build it. We connect it. | keep it as short as the English |
| `Footer.privacy` | Privacy | keep it as short as the English |
| `Common.whatsapp` | WhatsApp | keep it as short as the English |
| `Common.call` | Call | keep it as short as the English |
| `Common.back` | Back to home | keep it as short as the English |
| `NotFound.title` | This page doesn't exist | keep it as short as the English |
| `NotFound.lead` | The link may be old. Go back home, or message us on WhatsApp directly. | keep it as short as the English |
| `NotFound.metaTitle` | Page not found | keep it as short as the English |
| `NotFound.whatsappMessage` | Hi, I couldn't find a page on your site. | keep it as short as the English |
| `CaseStudy.problem` | The problem | keep it as short as the English |
| `CaseStudy.built` | What we built | keep it as short as the English |
| `CaseStudy.result` | The result | keep it as short as the English |
| `CaseStudy.cta` | Have a business like this? | keep it as short as the English |
| `CaseStudy.ctaLead` | Tell us how you work. We'll build your system. | keep it as short as the English |
| `CaseStudy.whatsappMessage` | Hi, I saw your work for {client} and want something similar. | keep it as short as the English |
| `CaseStudy.back` | All work | keep it as short as the English |
| `Privacy.title` | Privacy | keep it as short as the English |
| `Privacy.metaDescription` | What we see and keep when you visit this site. | keep it as short as the English |

## Process

1. Writers start now (Iteration 1) from this brief.
2. The owner approves the Kurdish; a second native reader approves the Arabic.
3. We put the text in during Iteration 3. CI then fails if any `[PLACEHOLDER` text is left.
