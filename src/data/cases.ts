export type CaseFigureVariant =
  | 'ap-intake'
  | 'policy-desk'
  | 'service-desk'
  | 'plant-ops'
  | 'saas-support'
  | 'referral-intake';

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  sector: string;
  industryId: string;
  solutionSlug: string;
  summary: string;
  context: string[];
  operatingContext: { label: string; value: string }[];
  challenge: string[];
  approach: { title: string; detail: string }[];
  guardrails: string[];
  highlights: { value: string; label: string; note: string }[];
  outcome: string[];
  openQuestions: string[];
  figure: CaseFigureVariant;
  figureCaption: string;
}

export const CASE_DISCLAIMER =
  'Illustrative scenario: a composite example written to show how an engagement could be structured. It is not a client engagement, and every figure is a planning assumption rather than a measured result.';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'invoice-intake-shared-services',
    number: '01',
    title: 'A shared services team clears invoice exceptions before they pile up',
    sector: 'Business & Administrative Services',
    industryId: 'business-administrative',
    solutionSlug: 'ai-automation',
    summary:
      'A three-entity finance team moves from inbox triage and manual keying to a three-lane intake workflow where only the uncertain documents reach a reviewer.',
    context: [
      'A shared services group supports three operating entities from one office. Every month, roughly 1,200 to 1,500 vendor invoices arrive in a single mailbox: some as structured PDFs, many as scans, and a steady trickle as phone photos of paper. Two accounts-payable specialists key header and line-item data into the ERP, match each invoice against a purchase order, and chase missing approvals by email.',
      'The team is not trying to remove people from the process. They want routine, PO-backed invoices to post without handling, and the exceptions to arrive as a short, owned list instead of a month-end backlog.',
    ],
    operatingContext: [
      { label: 'Volume', value: '1,200–1,500 invoices per month' },
      { label: 'Systems', value: 'Shared mailbox, ERP, PO register, approval portal' },
      { label: 'Team', value: 'Two AP specialists, one approver per entity' },
      { label: 'Constraint', value: 'Segregation of duties: the reviewer cannot post' },
    ],
    challenge: [
      'The bottleneck is not typing speed; it is rework. A missing PO number or an ambiguous tax line sends an invoice back to the business, where it waits behind other work. By the time it returns, the close is two days away and the same invoice has been opened four times.',
      'The team also cannot answer basic operational questions — how many invoices are waiting, why they are waiting, who owns each one — without rebuilding a spreadsheet from the mailbox.',
    ],
    approach: [
      {
        title: 'Triage by document quality, not by vendor',
        detail:
          'The workflow classifies each invoice and attempts extraction with a confidence score per field. Before anything is written, it checks the PO reference, vendor ID, currency, tax, and whether line totals reconcile.',
      },
      {
        title: 'Three lanes with explicit rules',
        detail:
          'A document posts automatically only when extraction confidence is at least 0.92, the PO matches on vendor and amount, and the line-item sum reconciles. Scores between 0.70 and 0.92 go to a review queue with the source page and the mismatch attached. Below 0.70, the workflow replies to the sender with the exact missing item.',
      },
      {
        title: 'Reviewers see one screen',
        detail:
          'The review screen shows the original document, extracted fields, PO line comparison, and prior correspondence side by side. Approving posts to the ERP; correcting a field records the change and feeds it back into extraction tuning.',
      },
      {
        title: 'A weekly exception review',
        detail:
          'Exception reasons are grouped by vendor and field. The team uses that list to fix vendor master data and adjust thresholds — not to keep adding rules for every unusual document.',
      },
    ],
    guardrails: [
      'No ERP write without either a signed-off auto-post rule or a human approval.',
      'Source documents retained according to the existing records policy, not a new parallel store.',
      'Segregation of duties preserved: a reviewer cannot approve a submission they created.',
      'Every automated decision logged with extracted fields, confidence, rule version, and reviewer action.',
    ],
    highlights: [
      { value: '55–65%', label: 'Touchless target by month four', note: 'Share of PO-backed invoices expected to post without manual keying.' },
      { value: '1 business day', label: 'Exception turnaround target', note: 'Time from exception raised to a named owner being notified.' },
      { value: '100%', label: 'Source-linked decisions', note: 'Every auto-post or review decision traceable to its source page.' },
    ],
    outcome: [
      'Routine invoices stop consuming specialist time, leaving review capacity for exceptions and vendor follow-up.',
      'Approvers receive a complete package — document, PO comparison, prior notes — instead of an email thread.',
      'Month-end close starts with a visible exception list rather than a search through the mailbox.',
    ],
    openQuestions: [
      'How clean is the vendor master, and who owns corrections when a vendor record is wrong?',
      'Which document types have enough volume to justify extraction in phase one?',
      'What is the current touchless rate, measured on a sample of two recent weeks?',
      'Which exception reasons should trigger a supplier conversation instead of a workflow change?',
    ],
    figure: 'ap-intake',
    figureCaption:
      'The intake path splits into three lanes: auto-post, human review, and return to sender. Only the middle lane reaches a person.',
  },
  {
    slug: 'policy-desk-professional-services',
    number: '02',
    title: 'A policy desk that answers with citations — and says when it cannot',
    sector: 'Financial & Professional Services',
    industryId: 'financial-professional',
    solutionSlug: 'generative-ai',
    summary:
      'A professional services firm turns 1,800 approved policies and procedures into a permission-aware question desk for engagement teams and new joiners.',
    context: [
      'A professional services firm keeps its operating policies across six collections: an intranet, two document libraries, a quality manual, an HR handbook, and a folder of engagement procedures. Each has its own owner and review cycle. New joiners learn quickly that the fastest way to get an answer is to ask a senior colleague.',
      'The firm wants a desk where staff can ask a policy question in plain language, get a short answer linked to the exact section of an approved document, and see who owns that document. Client-specific material is out of scope from day one.',
    ],
    operatingContext: [
      { label: 'Corpus', value: '1,800 approved documents across six collections' },
      { label: 'Pilot group', value: '40 users across advisory and compliance teams' },
      { label: 'Sources', value: 'Intranet, document libraries, quality manual, HR handbook' },
      { label: 'Boundary', value: 'No client files, no engagement-specific data' },
    ],
    challenge: [
      'Search returns documents, not answers. Staff open three or four PDFs to find one paragraph, and sometimes quote a superseded version to a client.',
      'A confident wrong answer about a policy is worse than no answer. The firm needs every response traceable to a current, approved source — and a clear path for questions the corpus cannot answer.',
    ],
    approach: [
      {
        title: 'Curate before choosing a model',
        detail:
          'The team selected 1,800 approved documents, removed superseded versions, and tagged each with an owner, effective date, and collection. Documents were split by section so a citation points to a clause rather than a 60-page PDF.',
      },
      {
        title: 'Filter by permission at retrieval',
        detail:
          'The user’s identity passes through to the retrieval layer. Only passages from collections that user can already open are eligible, so the assistant never becomes a side door into restricted material.',
      },
      {
        title: 'Answer, cite, or decline',
        detail:
          'The assistant answers only from retrieved passages, with inline links to the source section. If passages conflict or coverage is thin, it returns “not found,” shows the closest documents, and offers the document owner as a contact.',
      },
      {
        title: 'Review with a question set',
        detail:
          'Twenty real questions from new joiners and team leads form a regression set. Every corpus or prompt change is checked against it before release, and a monthly review covers stale documents and unanswered questions.',
      },
    ],
    guardrails: [
      'Permissions evaluated at retrieval time using the existing identity model.',
      'Every answer requires at least one citation; uncited answers are suppressed.',
      'The assistant is instructed to decline rather than infer when sources conflict.',
      'A named owner and review date are attached to each source collection.',
    ],
    highlights: [
      { value: '1,800', label: 'Approved documents in scope', note: 'Six collections, each with a named owner and review date.' },
      { value: '20', label: 'Questions in the regression set', note: 'Real questions from new joiners and team leads, re-run on every change.' },
      { value: '100%', label: 'Answers carrying a citation', note: 'Uncited responses are blocked before they reach the user.' },
    ],
    outcome: [
      'Staff get a first answer in seconds and can verify it in one click, without interrupting a senior colleague.',
      'Unanswered questions collect in one place, giving document owners a concrete list of gaps to fix.',
      'Policy owners can see which documents are actually being consulted and which are never opened.',
    ],
    openQuestions: [
      'Which collections are authoritative when two documents appear to conflict?',
      'How often should each collection be reviewed, and who signs off?',
      'Should the desk be open to contractors, and how would their access be scoped?',
      'What is the acceptable response time before a user gives up and asks a colleague?',
    ],
    figure: 'policy-desk',
    figureCaption:
      'A permission filter sits between the question and the model. When the approved sources do not support an answer, the desk routes the question to the document owner.',
  },
  {
    slug: 'service-desk-agent-approval',
    number: '03',
    title: 'A service desk agent that prepares the work — and waits before it writes',
    sector: 'Technology & SaaS',
    industryId: 'technology-saas',
    solutionSlug: 'ai-agents',
    summary:
      'An internal IT desk adds a read-only agent that gathers context and drafts resolutions for seven ticket types, with each write action held behind an explicit approval.',
    context: [
      'An internal IT desk at a software company handles about 2,300 tickets a quarter across seven common request types: access, laptop issues, software installs, VPN, email, shared drives, and new-hire setup. Agents use an ITSM platform, a knowledge base, a directory, and a chat tool.',
      'Before acting on a ticket, an agent typically opens four or five tabs to find the requester’s team, device, prior tickets, and the relevant procedure. The head of IT wants that preparation compressed, without giving a model permission to change access on its own.',
    ],
    operatingContext: [
      { label: 'Volume', value: 'About 2,300 tickets per quarter' },
      { label: 'Scope', value: 'Seven request types in the first release' },
      { label: 'Systems', value: 'ITSM, knowledge base, directory, chat' },
      { label: 'Launch mode', value: 'Read-only, with approvals for any write' },
    ],
    challenge: [
      'Most of the handling time is context gathering, not problem solving. The actual fix is often a known procedure once the right facts are on screen.',
      'The risk is equally obvious: an agent with write access to identity systems can create a security incident faster than it can save a minute. Autonomy has to be earned rung by rung.',
    ],
    approach: [
      {
        title: 'Launch read-only',
        detail:
          'Phase one gives the agent four read tools: search the knowledge base, look up the requester in the directory, read ticket history, and read device records. It drafts a resolution and suggests category and priority; a human sends everything.',
      },
      {
        title: 'A four-rung permission ladder',
        detail:
          'Read actions run automatically. Drafts are reviewed by the agent. Reversible writes — updating a ticket field, creating a subtask, attaching a note — require an explicit click. Consequential actions such as access changes or external emails are handed to a person in the ITSM and never executed by the agent.',
      },
      {
        title: 'Step limits and clean handoffs',
        detail:
          'A task may use at most eight tool calls and a 90-second budget. If either limit is reached, the agent stops and leaves a handoff package: what it checked, what it found, and what it would try next.',
      },
      {
        title: 'Audit by default',
        detail:
          'Every tool call, approval, and rejection is written to the ticket with the user, timestamp, inputs, and outcome. Supervisors can replay any prepared case end to end.',
      },
    ],
    guardrails: [
      'The agent operates with the requesting user’s permissions, not a super-user account.',
      'No write action executes without an explicit approval tied to a named person.',
      'Access changes, mailbox delegation, and external messages stay in the ITSM’s existing approval flow.',
      'A feature flag can disable the agent per queue without taking the desk offline.',
    ],
    highlights: [
      { value: '7', label: 'Request types in the pilot', note: 'Chosen for clean procedures and repeatable context gathering.' },
      { value: '4', label: 'Write actions held for approval', note: 'Ticket updates, subtasks, notes, and reassignment require a click.' },
      { value: '8 steps', label: 'Maximum tool calls per task', note: 'The agent hands off rather than looping when a task does not converge.' },
      { value: '100%', label: 'Tool calls written to the ticket', note: 'Inputs, outputs, and approval decisions are recorded for review.' },
    ],
    outcome: [
      'Agents open a ticket with the context already assembled and a draft ready to edit.',
      'The desk can measure where tickets stall, because every lookup and step is visible.',
      'IT keeps a single permission model: the agent can do no more than the person it helps.',
    ],
    openQuestions: [
      'Which ticket types have knowledge articles accurate enough to support a draft?',
      'What false-positive rate on access requests would the security team tolerate?',
      'Which write actions are genuinely reversible, and how is rollback tested?',
      'Who signs off when a new tool or write permission is added to the agent?',
    ],
    figure: 'service-desk',
    figureCaption:
      'Read tools run automatically; writes pass through an approval gate. The agent can prepare a resolution, but a person releases it.',
  },
  {
    slug: 'plant-operations-reporting',
    number: '04',
    title: 'Four plants, one definition of on-time — and a 7 a.m. exception digest',
    sector: 'Manufacturing & Supply Chain',
    industryId: 'manufacturing-supply-chain',
    solutionSlug: 'data-intelligence',
    summary:
      'A manufacturer replaces a Friday spreadsheet with one shared metric layer and a short daily digest that tells supervisors what moved and where to look.',
    context: [
      'A manufacturer runs four plants on a mix of production, warehouse, quality, and maintenance systems. The Friday operations report is assembled by two analysts from exports and local spreadsheets, a process that takes roughly a day and a half. By the time the report lands, the Monday meeting is already reacting to numbers that are six days old.',
      'Worse, the sites do not agree on what “on-time” means. One plant measures against the original promise date, another against the last confirmed date, and the corporate dashboard uses a third formula nobody can trace.',
    ],
    operatingContext: [
      { label: 'Footprint', value: 'Four plants, three source systems plus local logs' },
      { label: 'Baseline', value: 'Friday ops pack assembled in about 1.5 days' },
      { label: 'Metrics', value: 'Eleven critical metrics in the first release' },
      { label: 'Cadence', value: 'Daily 7:00 digest plus a weekly review' },
    ],
    challenge: [
      'The weekly meeting spends its first twenty minutes reconciling numbers instead of deciding what to do. Supervisors do not trust the corporate dashboard, so they keep their own spreadsheets.',
      'A language-model summary layered on top of conflicting sources would only produce faster disagreement. The definitions and the pipeline had to come first.',
    ],
    approach: [
      {
        title: 'Write down the definitions',
        detail:
          'Operations, finance, and plant leads agreed on one formula for on-time delivery and ten other metrics, each with an owner, source system, and known exclusions. The signed-off definition sheet became the contract for the pipeline.',
      },
      {
        title: 'Validate at ingestion',
        detail:
          'Each source feeds through checks for missing keys, duplicate shipment records, out-of-range dates, and late-arriving files. A metric is published only when its inputs pass, and the digest flags any source that missed its window.',
      },
      {
        title: 'A digest, not a dashboard',
        detail:
          'At 7:00 each weekday, supervisors receive a short digest: what moved outside its normal range, which plants or product lines are involved, and links to the underlying records. The dashboard still exists for investigation; the digest decides who looks at it.',
      },
      {
        title: 'Lineage for every number',
        detail:
          'Every published metric traces back through its transformation to the source fields. When an AI-generated summary mentions a change, it cites the published metric and record set it came from.',
      },
    ],
    guardrails: [
      'Definitions change only through a reviewed update to the metric dictionary.',
      'AI summaries may only reference published metrics; they cannot introduce new numbers.',
      'Role-based access is enforced at the query layer, including plant-level restrictions.',
      'Data freshness and late files are shown, not silently backfilled.',
    ],
    highlights: [
      { value: '4 → 1', label: 'Definitions of on-time', note: 'Four site-level formulas consolidated into one signed-off metric.' },
      { value: '11', label: 'Critical metrics in release one', note: 'A deliberately short list covering delivery, quality, throughput, and downtime.' },
      { value: '7:00', label: 'Daily exception digest', note: 'Delivered before the first shift handover, with links to source records.' },
      { value: '15 min', label: 'Weekly pack assembly target', note: 'Down from roughly a day and a half of manual export and spreadsheet work.' },
    ],
    outcome: [
      'Monday meetings start with the exceptions and the owner of each, not with a debate about whose number is right.',
      'Analysts stop rebuilding the same export and spend the time investigating variances.',
      'The metric layer becomes the foundation for later AI summaries and planning work.',
    ],
    openQuestions: [
      'Which source is authoritative when a plant’s local log disagrees with the central system?',
      'What movement threshold is meaningful for each metric, and who calibrates it?',
      'Which metrics truly need daily visibility, and which belong in the weekly review?',
      'How should late-arriving corrections be reflected in already-published digests?',
    ],
    figure: 'plant-ops',
    figureCaption:
      'Four plants feed four systems; validation and a single metric layer sit underneath both the daily digest and the weekly ops pack.',
  },
  {
    slug: 'saas-support-copilot',
    number: '05',
    title: 'An assistant inside the order desk, with a three-second fallback',
    sector: 'Retail & E-commerce',
    industryId: 'retail-ecommerce',
    solutionSlug: 'enterprise-integration',
    summary:
      'A multi-channel retailer embeds order lookup, policy answers, and draft replies inside its existing service console — without replacing the console or giving a model a new path to customer data.',
    context: [
      'A retailer’s order support team works in a custom service console alongside a ticketing tool, an order management system, and a policy library. Handling one case means switching between four browser tabs, copying order numbers, and checking the refund policy by hand.',
      'The team has no appetite for a new portal. They want help where they already work, with the same login, the same customer permissions, and a way to switch it off quickly if something looks wrong.',
    ],
    operatingContext: [
      { label: 'Surface', value: 'Existing order-desk console, ticket sidebar' },
      { label: 'Integrated systems', value: 'Ticketing tool, order management, policy library' },
      { label: 'Latency budget', value: '3 seconds for lookups before falling back to macros' },
      { label: 'Rollout', value: 'One queue first, then expand by request type' },
    ],
    challenge: [
      'Order status questions are simple but fragmented: the answer depends on shipping events, inventory, and the customer’s plan, which live in different systems.',
      'A slow or unavailable assistant is worse than none. During a peak period, an embedded lookup that hangs blocks the agent from helping the customer at all.',
    ],
    approach: [
      {
        title: 'A narrow contract with the host console',
        detail:
          'The console calls three endpoints: get order summary, search policy, and draft reply. Each accepts a ticket or order identifier and returns a structured result, so the host application never learns which model is used.',
      },
      {
        title: 'One gateway, two providers',
        detail:
          'An internal AI gateway routes requests, versions prompts, enforces redaction rules, and records cost and latency. Policy answers and draft replies can use different providers without changing anything in the console.',
      },
      {
        title: 'Designed to fail fast',
        detail:
          'Lookups time out after three seconds and fall back to the existing macro menu with a short notice. If the policy index is stale, the assistant shows the last index date instead of answering from memory.',
      },
      {
        title: 'One queue at a time',
        detail:
          'The assistant starts with the general order-status queue. Each feature has its own flag, so support leads can disable lookup or drafting separately without releasing the rest of the console.',
      },
    ],
    guardrails: [
      'The assistant inherits the agent’s role; it cannot retrieve orders the agent could not already open.',
      'Only minimum necessary fields are sent to an external model; payment data is redacted at the gateway.',
      'Every suggestion is attributed and editable; nothing is sent to a customer without the agent’s action.',
      'A kill switch per feature reverts the console to macros within one page reload.',
    ],
    highlights: [
      { value: '3', label: 'Core systems behind one contract', note: 'Ticketing, order management, and policy library exposed through three endpoints.' },
      { value: '2', label: 'Model providers behind one gateway', note: 'Routing and prompt versions are configuration, not application code.' },
      { value: '3s', label: 'Lookup timeout before fallback', note: 'The console reverts to macro guidance instead of blocking the agent.' },
      { value: '1 queue', label: 'Initial rollout scope', note: 'General order-status queue first; expansion decided by measured quality.' },
    ],
    outcome: [
      'Agents answer order-status questions without leaving the console or re-keying an order number.',
      'Support leads can compare draft acceptance and handling time before expanding to the next queue.',
      'The same gateway is reused for a second use case — refund policy checks — without new integration work.',
    ],
    openQuestions: [
      'What draft acceptance rate justifies expanding to the refund queue?',
      'Which fields must never leave the retailer’s environment, and how is that tested?',
      'What cost per lookup is acceptable during peak season?',
      'Who owns the feature flags and the rollback runbook when the assistant misbehaves?',
    ],
    figure: 'saas-support',
    figureCaption:
      'The assistant sits inside the existing console. A narrow API contract and a gateway keep providers replaceable and failures contained.',
  },
  {
    slug: 'referral-intake-clinic-network',
    number: '06',
    title: 'Referral paperwork organized before it reaches the scheduling team',
    sector: 'Healthcare & Life Sciences',
    industryId: 'healthcare-life-sciences',
    solutionSlug: 'generative-ai',
    summary:
      'A six-clinic network classifies incoming referral packets, extracts administrative fields, and flags missing items for staff review — with clinical judgment explicitly out of scope.',
    context: [
      'A network of six outpatient clinics receives about 900 referrals a month by fax, PDF attachment, and portal upload. Administrative staff open each packet, identify the referring provider, check whether the required fields are present, and index the document — often discovering a missing item only when scheduling tries to book.',
      'The network wants the paperwork organized before it reaches the scheduling team. It does not want a model making clinical judgments, triaging urgency, or contacting patients.',
    ],
    operatingContext: [
      { label: 'Footprint', value: 'Six clinics, shared administrative services' },
      { label: 'Volume', value: 'About 900 referrals per month' },
      { label: 'Inputs', value: 'Fax, PDF attachments, portal uploads' },
      { label: 'Scope boundary', value: 'Administrative fields only; no clinical assessment' },
    ],
    challenge: [
      'Fax quality varies, packets arrive out of order, and duplicate referrals are common when a patient is sent by more than one route.',
      'Any automation in a healthcare setting has to be narrow, explainable, and easy for staff to override. The back office needs a checklist, not an opinion.',
    ],
    approach: [
      {
        title: 'Classify and extract only administrative fields',
        detail:
          'The workflow identifies the document type, extracts fields such as patient identifiers, referring provider, requested service category, insurance details, and date received, and attaches the page number for each value.',
      },
      {
        title: 'A completeness check against one checklist',
        detail:
          'Extracted fields are compared with a 12-item administrative checklist. The result is a packet summary that shows what is present, what is missing, and which page to open.',
      },
      {
        title: 'Staff decide and send',
        detail:
          'Administrative staff review the summary and the source pages, correct anything misread, and send any follow-up through existing clinic workflows. The system never messages a patient, payer, or referring provider on its own.',
      },
      {
        title: 'Explicit scope exclusion',
        detail:
          'Clinical content is not interpreted, summarized for diagnosis, or scored for urgency. Fields outside the administrative checklist are ignored, and the exclusion is written into the system prompt, the review screen, and staff training.',
      },
    ],
    guardrails: [
      'No diagnosis, triage, or treatment recommendations — administrative extraction only.',
      'No outbound messages; every patient, payer, or provider communication is sent by staff.',
      'Human review and sign-off on every processed packet before it enters scheduling.',
      'Retention follows existing clinic records policy; no separate long-term document store is created.',
    ],
    highlights: [
      { value: '12', label: 'Administrative fields checked', note: 'Completeness checklist covering identifiers, provider, service category, and coverage.' },
      { value: '~900', label: 'Referrals per month in scope', note: 'Across six clinics and three intake channels.' },
      { value: '100%', label: 'Packets reviewed by staff', note: 'Extraction is a preparation aid; a person signs off before scheduling.' },
      { value: '0', label: 'Clinical decisions in scope', note: 'Triage, diagnosis, and urgency assessment are explicitly excluded.' },
    ],
    outcome: [
      'Scheduling receives a complete packet or a precise list of what is missing, instead of discovering gaps later.',
      'Administrative staff spend less time searching multi-page faxes for a member ID or a provider name.',
      'The network has a documented, auditable boundary between back-office automation and clinical work.',
    ],
    openQuestions: [
      'How should duplicate referrals across fax and portal be detected without merging the wrong records?',
      'What extraction accuracy is required before a checklist can be trusted for scheduling?',
      'Which existing systems will hold the reviewed summary, and for how long?',
      'What training do staff need to correct extraction errors without slowing intake?',
    ],
    figure: 'referral-intake',
    figureCaption:
      'Referral packets are classified and checked against an administrative checklist. Staff review every result; clinical judgment stays outside the system.',
  },
];

export const caseBySlug = Object.fromEntries(caseStudies.map((c) => [c.slug, c]));
export const caseBySolution = Object.fromEntries(caseStudies.map((c) => [c.solutionSlug, c]));
export const caseByIndustry = Object.fromEntries(caseStudies.map((c) => [c.industryId, c]));
