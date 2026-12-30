export interface SolutionSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface Solution {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  heroLead: string;
  application: string;
  icon: 'workflow' | 'generative' | 'agent' | 'data' | 'integration';
  diagram: 'workflow' | 'knowledge' | 'agent' | 'data' | 'integration';
  accent: string;
  figureCaption: string;
  patternCaption: string;
  scenarioSlug: string;
  challenges: string[];
  sections: SolutionSection[];
  useCases: { title: string; detail: string }[];
  benefits: { title: string; detail: string }[];
  considerations: string[];
}

export const solutions: Solution[] = [
  {
    slug: 'ai-automation',
    title: 'AI Workflow Automation',
    shortTitle: 'Workflow Automation',
    category: 'Operations & Productivity',
    summary: 'Turn document-heavy, rule-based processes into observable workflows, with a person in the loop wherever judgment is required.',
    heroLead: 'Most operations teams are not short of effort; they are short of flow. We map the path a request takes, automate the predictable middle, and give every exception a named owner.',
    application: 'Document intake, validation, routing, and approval for finance, operations, and shared-services teams.',
    icon: 'workflow',
    diagram: 'workflow',
    accent: '#3568F5',
    figureCaption: 'A document intake path with three outcomes: post automatically, prepare for review, or return to the sender with the missing item named.',
    patternCaption: 'Three confidence bands in practice. Only the middle band reaches a person, and every decision is logged against the source file.',
    scenarioSlug: 'invoice-intake-shared-services',
    challenges: [
      'The same invoice or order is keyed into three systems because nothing passes data forward.',
      'A missing field sends a request back to an inbox, where it sits until someone remembers it.',
      'Nobody can say how many items are waiting, how long they have waited, or who is responsible.',
    ],
    sections: [
      {
        heading: 'Where Rules End and Judgment Begins',
        body: [
          'Classic workflow tools are good at fixed paths: if a form is complete, route it to this queue. They break when a vendor changes its invoice layout, a request arrives as a phone photo, or a contract clause needs reading. We use AI only for the variable parts — reading the document, classifying the request, locating the matching purchase order — and keep routing, approvals, and write-backs deterministic.',
          'That split matters for maintenance. A rules engine is easy to audit; a model is good at variation. Keeping the two separate means one can change without destabilizing the other.',
        ],
      },
      {
        heading: 'Anatomy of an Automated Intake',
        body: [
          'A workable design starts with the physical path of a request: how it arrives, which fields are needed, which system owns the record, and who is allowed to approve an exception. Only then do we decide what to extract and where the confidence thresholds sit.',
          'Every stage leaves a trace — the source file, extracted fields, match result, and reviewer decision — so a team lead or an auditor can reconstruct any case six months later.',
        ],
        bullets: [
          'Intake from a shared mailbox, a portal, or scanned batches',
          'Field extraction with confidence scores and page references',
          'Matching against purchase orders, policies, or master records',
          'A review queue with a named owner, due date, and prior notes',
          'Write-back to the ERP or CRM only after a rule or approval clears it',
          'Retries, dead-letter handling, and a daily exception summary',
        ],
      },
      {
        heading: 'Human Approval Without Bottlenecks',
        body: [
          'The goal is not to remove people from the process. It is to stop asking them to do work a system can prepare. A reviewer should open one screen that shows the document, the extracted values, the mismatch, and the policy that applies — then approve, correct, or return it.',
          'Over time the exception reasons become the improvement backlog: a supplier that keeps sending bad PDFs, a PO field that is always blank, a threshold set too tight. The workflow gets quieter because the upstream causes get fixed.',
        ],
      },
    ],
    useCases: [
      { title: 'Invoice and three-way match', detail: 'Capture header and line items, match to PO and receipt, and route only mismatches to a reviewer.' },
      { title: 'Customer and claims intake', detail: 'Classify each request, check completeness, and attach account or policy context before assignment.' },
      { title: 'Vendor onboarding packets', detail: 'Collect tax, banking, and insurance forms, check expiry dates, and trigger follow-ups for missing items.' },
      { title: 'Contract deadline extraction', detail: 'Pull renewal dates, notice periods, and named parties into a reviewable calendar for legal or procurement.' },
    ],
    benefits: [
      { title: 'Routine work moves without touch', detail: 'Straight-through processing for the clean majority, measured as a rate rather than assumed.' },
      { title: 'One queue for exceptions', detail: 'Blocked items surface with an owner and the reason they stopped, not as silent delays.' },
      { title: 'Evidence for audit', detail: 'Source file, extracted values, rule version, and approval are stored together.' },
      { title: 'Capacity that flexes', detail: 'Volume spikes become a queue-length question instead of a hiring question.' },
    ],
    considerations: [
      'Start with one document type and one entity; expand after the exception reasons are understood.',
      'Agree confidence thresholds with the people who will review exceptions, and write them down.',
      'Keep source files and field-level decisions for as long as the records policy requires.',
      'Budget time for master-data cleanup, especially vendor and customer records.',
    ],
  },
  {
    slug: 'generative-ai',
    title: 'Generative AI Applications',
    shortTitle: 'Generative AI',
    category: 'Knowledge & Content',
    summary: 'Put internal knowledge to work with assistants that answer from approved documents, show their sources, and know when to say “I don’t know.”',
    heroLead: 'A general-purpose chatbot can write a memo. It cannot tell you which version of the travel policy applies to a contractor in Texas. That requires your documents, your permissions, and a citation trail.',
    application: 'Internal question desks, policy lookup, document summarization, and first-draft content operations.',
    icon: 'generative',
    diagram: 'knowledge',
    accent: '#7958E8',
    figureCaption: 'A question is matched to permitted passages, answered with citations, and declined when the approved sources are too thin to support a response.',
    patternCaption: 'The five checks between a question and a published answer. The “decline” branch is part of the product, not an error state.',
    scenarioSlug: 'policy-desk-professional-services',
    challenges: [
      'Policies and procedures live in six repositories with different owners and update cycles.',
      'Employees ask colleagues instead of searching, because search returns folders rather than answers.',
      'A confident wrong answer about a policy or a contract is worse than no answer at all.',
    ],
    sections: [
      {
        heading: 'Retrieval Is the Product',
        body: [
          'The model is one component. Most of the work is in the corpus: selecting authoritative sources, removing superseded versions, splitting documents by section, and attaching an owner and effective date. A clean, well-described corpus improves answer quality more than switching models.',
          'At question time, only passages the asking user is allowed to open are eligible. The model is asked to answer from those passages or decline; it is not asked to remember your business.',
        ],
      },
      {
        heading: 'What a Good Answer Looks Like',
        body: [
          'Every answer should do three things: answer the question in a few sentences, link to the exact source section, and state any assumption it made. If two sources conflict, it should show the conflict rather than silently pick a winner.',
          'For content teams, the same discipline applies to drafting: approved style guides, required disclosures, and an editor who signs off before publication.',
        ],
        bullets: [
          'Answers built only from approved, current sources',
          'Inline citations to section-level anchors',
          'A “not found” path routed to the document owner',
          'Document summaries with decisions and action items extracted',
          'Permission checks applied at retrieval, not only at login',
          'Per-answer feedback that feeds corpus fixes',
        ],
      },
      {
        heading: 'Keeping the Corpus Alive',
        body: [
          'Knowledge tools fail quietly when documents go stale. We assign an owner per collection, track when each source was last reviewed, and keep a regression set of real questions. When a policy changes, the test set shows whether the assistant got better or worse.',
          'A monthly review looks at unanswered questions and stale documents. Those two lists are usually a more useful roadmap than any feature request.',
        ],
      },
    ],
    useCases: [
      { title: 'Internal policy and HR desk', detail: 'Answer benefit, travel, and conduct questions with links to the current handbook section.' },
      { title: 'Proposal and RFP library', detail: 'Retrieve approved boilerplate, case descriptions, and security answers for bid teams to adapt.' },
      { title: 'Contract summarization', detail: 'Extract parties, terms, and renewal dates into a brief that legal counsel reviews.' },
      { title: 'Product documentation Q&A', detail: 'Help support and implementation teams find the current answer across release notes and manuals.' },
    ],
    benefits: [
      { title: 'Answers people can check', detail: 'A citation turns a plausible response into something a colleague can verify in one click.' },
      { title: 'Less interruption of senior staff', detail: 'Routine policy questions stop landing in the inbox of the person who wrote the policy.' },
      { title: 'Consistent application of rules', detail: 'Everyone sees the same current policy rather than the version a colleague remembers.' },
      { title: 'A knowledge asset that improves', detail: 'Unanswered questions become a concrete list of documents to fix or write.' },
    ],
    considerations: [
      'Curate and date every source; outdated documents produce outdated answers.',
      'Mirror existing permissions at retrieval time and test with real restricted accounts.',
      'Decide which questions the assistant must decline, and evaluate against a real question set.',
      'Name an owner for each collection and a cadence for review.',
    ],
  },
  {
    slug: 'ai-agents',
    title: 'AI Agent Solutions',
    shortTitle: 'AI Agents',
    category: 'Autonomous Execution',
    summary: 'Agents that take a defined task, use a short list of approved tools, and stop for a person before anything irreversible happens.',
    heroLead: 'The useful agent is not an autonomous colleague. It is a narrow, supervised worker that can look things up, prepare the next step, and hand over a clean decision.',
    application: 'Service-desk preparation, research briefs, case summaries, and bounded multi-step tasks across approved systems.',
    icon: 'agent',
    diagram: 'agent',
    accent: '#5A63E8',
    figureCaption: 'An agent takes a scoped goal, calls a small set of approved tools, and pauses at an approval gate before any consequential action.',
    patternCaption: 'Four rungs of agent autonomy and the control attached to each. The higher the consequence, the narrower the permission.',
    scenarioSlug: 'service-desk-agent-approval',
    challenges: [
      'Service teams spend minutes per ticket gathering context from four screens before they can act.',
      'Multi-step requests stall between teams because nobody owns the handoff.',
      'Autonomous actions without limits create security, cost, and audit exposure.',
    ],
    sections: [
      {
        heading: 'From Chatbot to Bounded Worker',
        body: [
          'A chatbot answers; an agent acts. That difference is useful only when the action is scoped: a clear goal, a known list of tools, a stopping condition, and a record of what happened. We define the task boundary before choosing a model.',
          '“Prepare a resolution draft for a VPN access ticket” is an agent task. “Fix the user’s laptop” is not. The narrower the task, the easier it is to test, evaluate, and trust.',
        ],
      },
      {
        heading: 'The Permission Ladder',
        body: [
          'Not every step deserves the same autonomy. We classify actions into four rungs — read, draft, reversible write, and consequential action — and attach a different control to each.',
          'This gives the business a dial instead of a switch. An agent can start read-only, earn draft privileges after evaluation, and only later receive narrowly scoped write access with an approval step.',
        ],
        bullets: [
          'Read: query approved systems with the requesting user’s own permissions',
          'Draft: prepare replies, tickets, and summaries for a person to edit',
          'Reversible write: create or update a record, with a tested undo path',
          'Consequential action: external messages, access changes, or money — always approved by a named person',
          'Every tool call logged with input, output, step number, and deciding rule',
        ],
      },
      {
        heading: 'Orchestration and Failure',
        body: [
          'Some tasks need more than one agent: one gathers context, another checks policy, a third drafts the output. We keep orchestration explicit — a state machine with defined handoffs rather than agents negotiating freely.',
          'Failure is designed, not discovered: step limits, timeouts, retry budgets, and a handoff package that tells the person what was tried and what remains. The agent’s job is to make the next human decision easier.',
        ],
      },
    ],
    useCases: [
      { title: 'IT service-desk preparation', detail: 'Gather requester context, check knowledge articles, and draft a resolution for agent approval.' },
      { title: 'Operations research briefs', detail: 'Collect records from approved systems and assemble a cited brief for a decision maker.' },
      { title: 'Customer case preparation', detail: 'Pull account history, summarize prior contacts, and propose a reply for the case owner.' },
      { title: 'Vendor document chase', detail: 'Track missing compliance documents and draft reminders for procurement staff to send.' },
    ],
    benefits: [
      { title: 'Fewer minutes per case', detail: 'Context gathering and first drafts happen before a person opens the ticket.' },
      { title: 'Consistent preparation', detail: 'Every case gets the same checks, regardless of who is on shift.' },
      { title: 'Actions you can audit', detail: 'Each tool call and approval is tied to a person and a ticket.' },
      { title: 'Human control at the right point', detail: 'People spend attention on judgment and exceptions, not tab switching.' },
    ],
    considerations: [
      'Launch read-only or draft-only before granting any write permission.',
      'Set explicit step limits, timeouts, and a handoff format before testing with real work.',
      'Test ambiguous and adversarial requests, including attempts to extract data or bypass approvals.',
      'Name an owner for every tool permission and review the list quarterly.',
    ],
  },
  {
    slug: 'data-intelligence',
    title: 'Data Intelligence',
    shortTitle: 'Data Intelligence',
    category: 'Analytics & Decision Support',
    summary: 'One agreed set of numbers, built from connected sources, with the exceptions flagged before the meeting starts.',
    heroLead: 'AI cannot fix a business that reports three different versions of on-time delivery. We start with shared definitions and clean pipelines, then add analysis and plain-language summaries on top.',
    application: 'Metric definition, data integration and validation, operational reporting, and exception-oriented decision support.',
    icon: 'data',
    diagram: 'data',
    accent: '#3568F5',
    figureCaption: 'Operational sources are validated, joined on shared keys, and published through one metric layer that feeds both reports and AI summaries.',
    patternCaption: 'Lineage for a single metric. If a summary cannot be traced back through this chain, it does not ship.',
    scenarioSlug: 'plant-operations-reporting',
    challenges: [
      'Three systems, three definitions of the same metric, one recurring meeting about whose number is right.',
      'Reports are rebuilt by hand every week and arrive after the decision has been made.',
      'AI initiatives stall because source data is incomplete, duplicated, or undocumented.',
    ],
    sections: [
      {
        heading: 'Definitions Before Dashboards',
        body: [
          'Most reporting problems are definition problems. Before touching the BI tool, we write down what each metric means, which system owns it, how it is calculated, and who signed off. That one page resolves more arguments than any chart.',
          'With definitions agreed, integration work has a target: join on stable keys, resolve duplicates, validate at ingestion, and record what was excluded.',
        ],
      },
      {
        heading: 'From Reporting to Exception Handling',
        body: [
          'A dashboard answers “what happened” for someone who already suspects where to look. An exception digest answers “what needs attention today” for everyone else.',
          'We combine scheduled views with short AI-written summaries that describe changes in plain language and link to the underlying records. The summary never introduces a number that is not in the published data.',
        ],
        bullets: [
          'A metric dictionary with formulas, owners, and exclusions',
          'Ingestion checks for missing keys, duplicates, range, and freshness',
          'A daily or weekly exception digest with thresholds agreed by operators',
          'Self-serve views for teams that want to investigate',
          'Field-level lineage from published metric back to source record',
          'Role-based access enforced at the query layer',
        ],
      },
      {
        heading: 'Quality and Governance That Hold',
        body: [
          'Data quality checks run where data enters and again before publication. Lineage shows where a number came from. Access rules apply to the data layer, not only to the dashboard in front of it.',
          'None of this is glamorous; all of it determines whether people trust the numbers. When a source is late or incomplete, the digest says so instead of quietly filling the gap.',
        ],
      },
    ],
    useCases: [
      { title: 'Unified operations reporting', detail: 'One view of delivery, throughput, and quality built from shared definitions across sites.' },
      { title: 'Margin and cost variance', detail: 'Compare planned and actual cost by product line with drill-down to source transactions.' },
      { title: 'Data preparation for AI', detail: 'Clean, document, and permission-tag source material before building retrieval or agents on top.' },
      { title: 'Exception monitoring', detail: 'Flag unusual changes in volume, cost, or cycle time and route them to an owner.' },
    ],
    benefits: [
      { title: 'One number per metric', detail: 'Arguments move from “whose number is right” to “what should we do about it.”' },
      { title: 'A reporting cycle measured in minutes', detail: 'The weekly pack assembles itself; analysts investigate variances instead of exports.' },
      { title: 'Fewer surprises', detail: 'Thresholds catch drift early, with links to the records behind the change.' },
      { title: 'Dependable AI inputs', detail: 'Summaries and models draw from validated, documented data rather than raw exports.' },
    ],
    considerations: [
      'Agree definitions and owners before building dashboards or models.',
      'Document source freshness, known gaps, and late-arriving data behavior.',
      'Run validation at ingestion and again before publication.',
      'Tie every AI summary to published metrics and show its supporting records.',
    ],
  },
  {
    slug: 'enterprise-integration',
    title: 'Enterprise AI Integration',
    shortTitle: 'Enterprise Integration',
    category: 'Architecture & Connectivity',
    summary: 'Connect AI capabilities to the CRM, ERP, service desk, and identity systems your teams already use — cleanly, and without locking yourself to one provider.',
    heroLead: 'The AI feature that matters is rarely a new portal. It is a panel inside the tool your team already has open, using the access they already hold.',
    application: 'API connectivity, in-app assistants, provider gateways, identity propagation, and reliable data flows between systems.',
    icon: 'integration',
    diagram: 'integration',
    accent: '#2454E0',
    figureCaption: 'A narrow integration layer connects existing business applications to AI capabilities through contracts, credentials, retries, and logging.',
    patternCaption: 'A provider-agnostic gateway: business workflows call one internal contract, while providers, fallbacks, and redaction rules sit behind it.',
    scenarioSlug: 'saas-support-copilot',
    challenges: [
      'AI pilots sit beside the workflow and depend on copy-paste between tools.',
      'Every new tool creates another identity silo and another audit gap.',
      'Providers change models, prices, and limits; business workflows should not change with them.',
    ],
    sections: [
      {
        heading: 'Embedded, Not Adjacent',
        body: [
          'We start with the surface where the work happens: a ticket sidebar, a CRM record, an order console, a document viewer. The integration contract stays narrow — read this record, fetch this passage, draft this reply — so the feature ships without redesigning the host system.',
          'Where no API exists, we say so early and evaluate event exports, read-only database views, or a thin adapter instead of pretending the integration is trivial.',
        ],
        bullets: [
          'REST and webhook connectors to core business systems',
          'In-app panels and sidebar extensions inside existing tools',
          'Single sign-on and scoped service identity with managed secrets',
          'Versioned data contracts with clear ownership',
          'Retries, timeouts, circuit breakers, and visible failure states',
          'End-to-end audit logging across every call',
        ],
      },
      {
        heading: 'One Contract, Replaceable Providers',
        body: [
          'We put a thin gateway between business workflows and AI services. Workflows call one internal interface; the gateway handles model choice, prompt versions, rate limits, fallback, and cost logging. Swapping a provider becomes a configuration change, not a rewrite.',
          'The same gateway enforces what may leave the environment: which fields are redacted, which documents are eligible, and which requests must stay on an internal model.',
        ],
      },
      {
        heading: 'Identity, Data Flow, and Scale',
        body: [
          'Access should not be re-implemented for every AI feature. We pass the user’s identity through to retrieval and tool calls so the model only sees what that user could already open. Service accounts are scoped per function, rotated, and stored in a managed secret store.',
          'For scale, reusable connectors and documented patterns beat bespoke point-to-point code. The second and third use case should cost less than the first.',
        ],
      },
    ],
    useCases: [
      { title: 'CRM and help-desk assistant panel', detail: 'Surface summaries, policy answers, and draft replies beside the record the agent already has open.' },
      { title: 'Document repository integration', detail: 'Connect knowledge sources with permission-aware retrieval and section-level citations.' },
      { title: 'ERP write-back with approval', detail: 'Let prepared records enter the ERP only after a reviewer confirms the matched fields.' },
      { title: 'Provider-agnostic AI gateway', detail: 'Give every workflow one internal contract for model access, fallback, and cost tracking.' },
    ],
    benefits: [
      { title: 'Adoption inside familiar tools', detail: 'No new portal to learn and no second login for staff.' },
      { title: 'A single source of truth', detail: 'Records stay in the system that owns them instead of being copied into a side tool.' },
      { title: 'Consistent access and audit', detail: 'Existing identity, logging, and permission rules extend to AI features.' },
      { title: 'Components you can replace', detail: 'Models, providers, and vendors change without reworking the workflow.' },
    ],
    considerations: [
      'Map system ownership, APIs, and authentication requirements before promising a feature.',
      'Design timeout, fallback, and user-visible failure behavior for every dependency.',
      'Keep credentials in a managed secret store and scope them to the minimum required.',
      'Instrument cost and latency per workflow; document integration contracts for internal teams.',
    ],
  },
];

export const solutionBySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));
