# Product Requirements Document + SDLC
## AI CA Assistant — Automated GST/ITR Summary Tool for Indian Small Businesses

**Product Name:** TaxEase AI (working title)
**Version:** 1.0
**Author:** Sujal
**Date:** June 2026
**Status:** Draft
**Inspired by:** YC Summer 2026 RFS — "AI-Native Service Companies"

---

## Table of Contents

1. Executive Summary
2. Problem Statement
3. Target Users
4. Goals & Success Metrics
5. Features (Phase 1 + Phase 2)
6. Tech Stack
7. User Flow
8. SDLC — Software Development Life Cycle
9. Milestones & Timeline
10. Risks & How to Handle Them
11. Future Vision (v2+)

---

## 1. Executive Summary

TaxEase AI is a Python-based web tool that helps small Indian businesses — shopkeepers, freelancers, and sole proprietors — understand their GST and ITR obligations without hiring a CA for basic queries.

The user uploads their income/expense data (Excel or PDF). The AI parses it, runs it through the Anthropic API, and gives back a plain-language summary: what they owe, what documents they need, and what deadlines are coming.

**Why this fits YC's thesis:** YC said in Summer 2026 — "don't build a tool that helps people do their work, just do the work." This product does the CA's basic summarization work so the business owner doesn't have to hire one for simple filings.

**Why this is the right project for you:** You completed ITR training in Pune. You understand this domain better than most developers. You're building in Python which is perfect for data parsing + AI integration. And Nagpur is full of small businesses that are your first 50 users.

---

## 2. Problem Statement

### The Reality for Small Businesses in India

India has over **63 million MSMEs** (Micro, Small, Medium Enterprises). Most of them:

- Don't understand GST well enough to file confidently
- Pay CAs ₹3,000–10,000 per filing for what is often routine work
- Miss deadlines because they don't know when to file (GSTR-1, GSTR-3B, ITR-4, etc.)
- Get confused by jargon: ITC, HSN codes, TDS, Section 44ADA, etc.
- Can't afford dedicated accounting software (Tally is ₹18,000/year)

### What Happens Today

A shopkeeper in Nagpur earns ₹8 lakh/year. Come March, they:
1. Collect all their bills in a folder
2. Go to their local CA
3. Wait 3–7 days
4. Pay ₹4,000–6,000
5. Understand nothing about their own taxes

This is a broken experience. The CA isn't doing anything magical for simple cases — they're just reading the numbers and mapping them to government forms.

**TaxEase AI does that mapping step — automatically, instantly, in plain Hindi/English.**

---

## 3. Target Users

### Primary User: Small Business Owner / Freelancer

| Attribute | Details |
|-----------|---------|
| Location | Tier 2–3 cities: Nagpur, Pune, Nashik, Aurangabad |
| Age | 25–50 |
| Income | ₹3L – ₹25L/year |
| Tech literacy | Basic smartphone user, WhatsApp-fluent |
| Pain point | Doesn't know what to file, when, or how much |
| Willingness to pay | ₹199–499/month or ₹999 per filing |

### Secondary User: Junior CA / CA Student

Someone who handles 20–30 small clients. They want to automate the tedious summarization work so they can focus on actual advisory work.

### Who This is NOT For

- Large businesses with complex GST structures (manufacturing chains, exports)
- Anyone with TDS complications or multiple business entities
- Startups with foreign transactions

---

## 4. Goals & Success Metrics

| Goal | How We Measure It |
|------|--------------------|
| Parse income/expense data correctly | 90%+ accuracy on test inputs |
| Generate useful GST/ITR summary | User says "this helped" in feedback |
| Handle common filing types (ITR-4, GSTR-3B) | Covers 80% of small business cases |
| Fast turnaround | Summary generated in under 30 seconds |
| Simple enough for non-tech users | Anyone can use it with no tutorial |
| First 50 users in Nagpur | Real people using it, not just testers |

---

## 5. Features

---

### Phase 1: Core Tool (Week 1–3)
**Goal: Make something that works and is useful. No fancy UI needed.**

#### Feature 1.1 — File Upload
- User uploads Excel (.xlsx) or CSV file with income and expense data
- Columns expected: Date, Description, Amount, Type (Income/Expense), Category
- If user doesn't have a structured file, provide a downloadable template

#### Feature 1.2 — Data Parser (Python)
- Python reads the uploaded file using `pandas`
- Calculates:
  - Total income
  - Total expenses
  - Net profit
  - Estimated taxable income
  - Whether GST registration is needed (threshold: ₹40L for goods, ₹20L for services)
  - Which ITR form likely applies (ITR-1, ITR-3, or ITR-4 for presumptive)

#### Feature 1.3 — AI Summary Generator
- Parsed data is sent to the Anthropic API
- Prompt instructs the AI to explain in simple English (or Hindi mix):
  - What the person's financial situation looks like
  - Whether they need to file GST, and what form
  - Which ITR form applies and why
  - Estimated tax liability (rough)
  - Key deadlines coming up
  - What documents to keep ready

#### Feature 1.4 — Summary Output Page
- Clean output showing:
  - Your numbers (income, expenses, profit)
  - What you need to file
  - Upcoming deadlines
  - Documents checklist
  - A disclaimer: "This is an AI estimate. Consult a CA for final filing."

#### Feature 1.5 — Basic Flask Web UI
- Single-page web app
- Upload form → Processing spinner → Results page
- No login required in v1
- Mobile-friendly (users will open this on phones)

---

### Phase 2: Intelligence Layer (Week 4–6)
**Goal: Make it smarter and stickier.**

#### Feature 2.1 — PDF Upload Support
- Accept scanned invoices or bank statements as PDF
- Use `pdfplumber` to extract text
- Parse and process same as Excel

#### Feature 2.2 — Deadline Reminder System
- User enters their business type + state
- System generates their personal filing calendar
- Email/WhatsApp reminder 7 days before each deadline
- GSTR-1, GSTR-3B, ITR, TDS filing dates all covered

#### Feature 2.3 — Conversational Q&A
- After summary is generated, user can ask follow-up questions
- "What is ITC and can I claim it?"
- "I have 2 employees. Do I need to deduct TDS?"
- Powered by Anthropic API with context from their uploaded data

#### Feature 2.4 — Multi-language Output
- Toggle between English and Hindi output
- Marathi support if there's demand from Maharashtra users

#### Feature 2.5 — Save & Track (user accounts)
- Simple login with email
- Save past summaries
- Year-over-year comparison: "Your income grew 18% from last year"

---

## 6. Tech Stack

| Layer | Tool | Why |
|-------|------|-----|
| Language | Python 3.11+ | Your core skill, perfect for data + AI |
| Data parsing | pandas | Industry standard for Excel/CSV processing |
| PDF reading | pdfplumber | Best Python library for PDF text extraction |
| AI | Anthropic API (claude-sonnet) | You've already worked with this |
| Web framework | Flask | Simple, beginner-friendly Python web framework |
| Frontend | HTML + CSS + vanilla JS | Your existing skill, no new framework needed |
| File handling | openpyxl | Read/write Excel files in Python |
| Deployment | Render.com or Railway.app | Free tier, easy Python deployment |
| Database (Phase 2) | SQLite → PostgreSQL | Start simple, scale later |
| Email (Phase 2) | SendGrid (free tier) | Deadline reminders |

### Why Not Django?
Django is more powerful but has a steep learning curve. Flask is 50 lines to get a working web app. Start with Flask, migrate later if needed.

### Why Not Node.js?
Python has far better libraries for data parsing (pandas, pdfplumber). Since this product lives and dies on data processing quality, Python is the right choice.

---

## 7. User Flow

```
HOME PAGE
    ↓
"Upload your income/expense file"
    ↓
Upload Excel / CSV
    ↓
[Python parser runs]
Calculate: income, expenses, profit, GST threshold, ITR type
    ↓
[Anthropic API call]
Generate plain-language summary
    ↓
RESULTS PAGE
┌─────────────────────────────────────┐
│ Your Financial Snapshot             │
│ Total Income:     ₹8,40,000         │
│ Total Expenses:   ₹2,10,000         │
│ Net Profit:       ₹6,30,000         │
├─────────────────────────────────────┤
│ What You Need to File               │
│ ✓ ITR-4 (Presumptive Income)        │
│ ✓ GST not required (below ₹40L)    │
├─────────────────────────────────────┤
│ Upcoming Deadlines                  │
│ July 31 — ITR filing due            │
│ July 20 — GSTR-3B (if registered)  │
├─────────────────────────────────────┤
│ Documents to Keep Ready             │
│ □ Form 26AS                         │
│ □ Bank statements                   │
│ □ Purchase invoices                 │
└─────────────────────────────────────┘
    ↓
[Phase 2] Ask follow-up questions
    ↓
[Phase 2] Save this + get reminders
```

---

## 8. SDLC — Software Development Life Cycle

SDLC is the structured process for how software gets built from idea to production. There are several models — Waterfall, Agile, Spiral, etc. For a solo developer building an MVP, **Agile (iterative)** is best.

Here's how the SDLC applies to TaxEase AI:

---

### Phase 1 — Planning

**What happens:** Define what you're building, why, and for whom. Set the scope.

**For TaxEase AI:**
- Product: AI-powered GST/ITR summarizer for Indian small businesses
- Scope for v1: File upload → Parse → AI summary → Display results
- Out of scope for v1: Login, payments, multi-language, PDF support
- Resources: 1 developer (you), MacBook Air M2, free API tiers
- Risk: Anthropic API costs money at scale (plan for this)

**Output of this phase:** This PRD document.

---

### Phase 2 — Requirements Analysis

**What happens:** Break the product down into detailed, specific requirements. What exactly does each feature do? What are the inputs and outputs?

**For TaxEase AI:**

| Requirement | Input | Process | Output |
|-------------|-------|---------|--------|
| Parse Excel | .xlsx file | pandas reads columns | dict of totals |
| Check GST threshold | total income | compare to ₹40L / ₹20L | boolean + reason |
| Determine ITR type | income type, amount | rule-based logic | ITR-1/3/4 + reason |
| Generate AI summary | parsed dict | Anthropic API call | plain-text summary |
| Display results | summary text | HTML template render | results page |

**Non-functional requirements:**
- Response time under 30 seconds
- Works on mobile browsers
- Handles files up to 5MB
- Clear error messages if file format is wrong

**Output of this phase:** Feature spec table above + data flow diagram.

---

### Phase 3 — System Design

**What happens:** Decide the architecture. How do the pieces connect? What does the folder structure look like?

**For TaxEase AI:**

```
taxease-ai/
│
├── app.py                  ← Flask app entry point
├── requirements.txt        ← Python dependencies
│
├── core/
│   ├── parser.py           ← Excel/CSV parsing logic (pandas)
│   ├── gst_rules.py        ← GST threshold & type rules
│   ├── itr_rules.py        ← ITR form determination logic
│   └── ai_summary.py       ← Anthropic API call logic
│
├── templates/
│   ├── index.html          ← Upload page
│   └── results.html        ← Summary output page
│
├── static/
│   ├── style.css           ← Basic styling
│   └── script.js           ← Upload handling
│
├── uploads/                ← Temporary file storage (not committed to git)
└── tests/
    ├── test_parser.py      ← Unit tests for parser
    └── test_gst_rules.py   ← Unit tests for rules
```

**Data flow:**
```
User uploads file
    → Flask route receives it
    → parser.py processes it
    → gst_rules.py + itr_rules.py evaluate it
    → ai_summary.py sends structured data to Anthropic
    → Flask renders results.html with the response
```

**Output of this phase:** Folder structure + data flow diagram.

---

### Phase 4 — Implementation (Coding)

**What happens:** Actually write the code. This is where most of your time goes.

**For TaxEase AI — build in this order:**

**Week 1:**
- Set up Flask project structure
- Write parser.py: read Excel, calculate income/expense/profit
- Write gst_rules.py: threshold logic
- Write itr_rules.py: form determination logic
- Test all three with sample data files

**Week 2:**
- Write ai_summary.py: craft the prompt, call Anthropic API, return text
- Build index.html: upload form
- Build results.html: display the summary + numbers
- Wire it all together in app.py

**Week 3:**
- Test with real data (create your own test cases)
- Fix bugs
- Add error handling (bad file format, API failure, empty file)
- Make it mobile-friendly

**Sample prompt for the AI (in ai_summary.py):**
```python
prompt = f"""
You are a knowledgeable tax assistant for Indian small businesses.
A business owner has shared their financial data with you.

Here is their data:
- Total Income: ₹{data['total_income']:,.0f}
- Total Expenses: ₹{data['total_expenses']:,.0f}
- Net Profit: ₹{data['net_profit']:,.0f}
- Business Type: {data['business_type']}
- GST Registration Required: {data['gst_required']}
- Applicable ITR Form: {data['itr_form']}

Please explain in simple, friendly language (mix of English and Hindi is fine):
1. What their financial situation looks like this year
2. Whether they need to file GST, and what form
3. Which ITR form they should use and why
4. A rough estimate of their tax liability
5. The 3 most important upcoming deadlines
6. What documents they should keep ready

Keep it simple. Avoid CA jargon. The user is a shopkeeper, not an accountant.
End with a short disclaimer that they should consult a CA for final filing.
"""
```

**Output of this phase:** Working codebase on GitHub.

---

### Phase 5 — Testing

**What happens:** Verify that everything works correctly, handles edge cases, and doesn't break.

**Types of testing for TaxEase AI:**

**Unit Testing** (test individual functions)
- Does parser.py correctly calculate totals?
- Does gst_rules.py return the right threshold decision?
- Does itr_rules.py pick the right form for each income bracket?

**Integration Testing** (test the whole flow)
- Upload a real Excel file → does the summary make sense?
- Upload a badly formatted file → does it show a helpful error?
- What if the Anthropic API is slow? Does the app wait gracefully?

**User Testing** (give it to real people)
- Give it to 5 people in Nagpur — a shopkeeper, a freelancer, a tutor
- Ask: "Was this useful? Was anything confusing?"
- Fix what they find confusing

**Test cases to cover:**
- Income below GST threshold (₹20L services, ₹40L goods)
- Income above GST threshold
- Mixed income (salary + freelance)
- Zero expenses file
- Wrong file format uploaded (.jpg, .pdf before PDF support)
- Very large file (stress test)

**Output of this phase:** Test results document + list of bugs found and fixed.

---

### Phase 6 — Deployment

**What happens:** Put the app on the internet so real users can access it.

**For TaxEase AI:**

**Step 1 — Prepare for deployment**
- Create `requirements.txt` with all Python dependencies
- Add `.env` file for API keys (never commit this to GitHub)
- Add `Procfile` for Render.com: `web: python app.py`

**Step 2 — Deploy to Render.com (free)**
- Push code to GitHub
- Connect GitHub repo to Render.com
- Set environment variables (ANTHROPIC_API_KEY)
- Render auto-deploys on every git push

**Step 3 — Custom domain (optional)**
- Buy `taxeaseai.in` from GoDaddy (~₹800/year)
- Connect to Render via DNS settings
- (Same workflow you learned during ITR training in Pune)

**Step 4 — Monitor**
- Render shows request logs
- Watch for API errors, slow responses
- Set up UptimeRobot (free) to ping your app every 5 minutes

**Output of this phase:** Live URL you can share with users.

---

### Phase 7 — Maintenance & Iteration

**What happens:** Keep the app working, fix bugs that come up, and add features based on user feedback.

**For TaxEase AI:**
- Tax rules change every budget (February). Update rules annually.
- Anthropic API may change pricing. Monitor usage.
- Users will find bugs you didn't test for. Fix them quickly.
- After 50 users, look at what questions they ask most — those become Phase 2 features.

**The feedback loop:**
```
User uses app
    → Finds something confusing or wrong
    → You fix it in a day or two
    → Deploy fix
    → User comes back
```

This cycle is what separates good products from ones that die after 1 week.

---

## 9. Milestones & Timeline

| Week | Phase | What You Build | Done When |
|------|-------|----------------|-----------|
| 1 | Implementation | parser.py + rules logic + test data | Can calculate income/GST/ITR type from a file |
| 2 | Implementation | Flask app + AI summary + HTML pages | Full flow works locally |
| 3 | Testing | Bug fixes + real user data testing + error handling | 5 people have used it, major bugs fixed |
| 4 | Deployment | Deploy to Render + share with 10 real users | Live URL, first real users |
| 5–6 | Phase 2 | PDF support + deadline reminders + Q&A | Second feature set live |

---

## 10. Risks & How to Handle Them

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Anthropic API costs money at scale | Medium | High | Add usage limits per user in v1; charge users in v2 |
| Tax rules are complex — AI gives wrong advice | High | High | Always show disclaimer; never claim to replace a CA |
| Users upload wrong file format | High | Low | Clear error messages + downloadable template |
| App goes down (Render free tier) | Medium | Medium | Upgrade to paid if real users depend on it |
| GST rules change in budget | Medium | Medium | Build rules as config, not hardcoded — easy to update |
| Users don't trust AI for taxes | High | High | Build trust with disclaimer, accuracy focus, real CA validation |

---

## 11. Future Vision (v2+)

- **WhatsApp bot:** User sends their Excel file to a WhatsApp number, gets summary back in 60 seconds. Zero learning curve for non-tech users.
- **CA partnership:** Let CAs white-label TaxEase AI for their clients. CA gets ₹99/client/month recurring.
- **Auto-filing:** Connect to GST portal API and auto-fill GSTR-1 drafts.
- **Vernacular support:** Full Marathi and Hindi interface.
- **Accountant dashboard:** One CA managing 30+ clients, all summaries in one place.
- **YC application:** Once you have 200+ active users and ₹50K+ in revenue, this becomes a fundable startup.

---

## Appendix: Key Indian Tax Terms Glossary

| Term | Plain English |
|------|--------------|
| GST | Tax on goods and services sold. Collected from customers, paid to govt. |
| GSTR-1 | Monthly/quarterly report of all sales invoices |
| GSTR-3B | Summary return + actual tax payment |
| ITR-1 | For salaried individuals with simple income |
| ITR-3 | For business owners with complex accounts |
| ITR-4 | For small business owners using presumptive taxation (easiest form) |
| ITC | Input Tax Credit — GST you paid on purchases, which offsets what you owe |
| TDS | Tax Deducted at Source — employer/client deducts tax before paying you |
| Section 44ADA | Presumptive tax for freelancers: pay tax on 50% of income, no need to maintain accounts |
| Section 44AD | Same for small traders: pay tax on 8% of turnover |
| Form 26AS | Your tax credit statement — shows all TDS deducted on your behalf |

---

*This document is a living spec. Update it as the product evolves and users give feedback.*
*Last updated: June 2026*
