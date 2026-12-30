export interface Industry {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  entryPoint: string;
  context: string;
  figureCaption: string;
  caseSlug: string;
  applications: { title: string; detail: string }[];
  consideration: string;
  visual: 'finance' | 'retail' | 'healthcare' | 'manufacturing' | 'technology' | 'business';
}

export const industries: Industry[] = [
  {
    id: 'financial-professional',
    title: 'Financial & Professional Services',
    shortTitle: 'Financial & Professional Services',
    summary: 'Document-heavy review, policy lookup, and client-service support, with a person signing off on every professional judgment.',
    entryPoint: 'Review packs, policy questions, and onboarding documentation',
    context:
      'A single client file can include a credit memo, an engagement letter, identity documents, and three email threads of approvals. Senior staff spend hours locating a clause or checking whether a pack is complete — work that is necessary but not the reason the client hired them. AI helps most here when it prepares the file, cites the source, and leaves the judgment to the professional.',
    figureCaption: 'Documents are indexed on arrival, checked against a review checklist, and routed to the right reviewer with source pages attached.',
    caseSlug: 'policy-desk-professional-services',
    applications: [
      { title: 'Document processing', detail: 'Extract parties, dates, amounts, and expiries from statements, applications, and supporting files for review.' },
      { title: 'Knowledge retrieval', detail: 'Find policy guidance, precedents, and procedures with citations to the current approved version.' },
      { title: 'Review preparation', detail: 'Assemble a checklist and surface missing documents before a case reaches a reviewer.' },
      { title: 'Client-service support', detail: 'Draft consistent replies grounded in approved service information and account context.' },
      { title: 'Internal process automation', detail: 'Coordinate intake, routing, and approval steps across advisory, compliance, and operations.' },
    ],
    consideration:
      'Client confidentiality, record retention, and professional review standards decide what is automated and what stays under human sign-off. No output reaches a client without a named reviewer.',
    visual: 'finance',
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail & E-commerce',
    shortTitle: 'Retail & E-commerce',
    summary: 'Support operations, product information, and channel content that keep pace with the catalogue and the order volume.',
    entryPoint: 'Order-status support, catalogue cleanup, and content operations',
    context:
      'Retail teams manage thousands of product attributes, a stream of order-status questions, and channel-specific copy that has to stay consistent. Supplier data arrives in inconsistent formats, and support agents switch between the help desk, order system, and policy pages to answer a simple question. The useful wins are close to the workflow: a cleaner catalogue, a faster order lookup, a draft reply that already knows the refund rule.',
    figureCaption: 'Order and catalogue records feed support and content workflows; product claims are checked against authoritative data before publishing.',
    caseSlug: 'saas-support-copilot',
    applications: [
      { title: 'Customer support assistance', detail: 'Classify inquiries, retrieve order and policy context, and draft replies inside the existing service console.' },
      { title: 'Product information management', detail: 'Normalize supplier attributes, flag incomplete records, and suggest categories for review.' },
      { title: 'Demand and inventory analysis', detail: 'Summarize sales and stock patterns to prepare planning discussions.' },
      { title: 'Customer insight synthesis', detail: 'Group recurring feedback themes across reviews, tickets, and returns for merchandising and service teams.' },
      { title: 'Content operations', detail: 'Adapt descriptions and help content across channels while keeping claims within approved product data.' },
    ],
    consideration:
      'Customer-facing text is reviewed for accuracy, and price, stock, or delivery claims are checked against the systems of record rather than model memory.',
    visual: 'retail',
  },
  {
    id: 'healthcare-life-sciences',
    title: 'Healthcare & Life Sciences',
    shortTitle: 'Healthcare & Life Sciences',
    summary: 'Administrative and knowledge workflows that take paperwork off clinical and research staff, without touching clinical judgment.',
    entryPoint: 'Referral packets, document indexing, and internal policy lookup',
    context:
      'Clinics and research organizations run on documents: referral packets, scheduling forms, supplier records, protocols, and internal policies. Much of the delay is administrative — a missing field, a packet that arrives by fax, a policy that lives in three versions. AI can organize that paperwork and make approved guidance easier to find, provided the scope stops clearly before diagnosis, triage, or treatment.',
    figureCaption: 'Incoming referral packets are classified and checked against an administrative checklist; staff review every result before scheduling acts on it.',
    caseSlug: 'referral-intake-clinic-network',
    applications: [
      { title: 'Administrative workflow assistance', detail: 'Organize forms, referrals, and scheduling information for staff review and follow-up.' },
      { title: 'Document management', detail: 'Classify and index administrative documents with consistent metadata and retention tags.' },
      { title: 'Research information retrieval', detail: 'Search approved reference material and compile source-linked summaries for research teams.' },
      { title: 'Internal knowledge systems', detail: 'Help staff locate policies, protocols, and operational guidance from approved sources.' },
    ],
    consideration:
      'Applications are limited to administrative and informational support. They do not provide diagnosis, treatment recommendations, triage, or clinical decision support. Any patient-facing or payer-facing action stays with staff.',
    visual: 'healthcare',
  },
  {
    id: 'manufacturing-supply-chain',
    title: 'Manufacturing & Supply Chain',
    shortTitle: 'Manufacturing & Supply Chain',
    summary: 'Clearer reporting across plants, suppliers, and logistics records — with shared definitions and exceptions that surface the same morning.',
    entryPoint: 'Operations reporting, supplier document intake, and exception monitoring',
    context:
      'A manufacturing operation coordinates suppliers, production logs, quality notes, shipping documents, and site-level spreadsheets. Information arrives in mixed formats from partners and from the plant floor, and each site tends to develop its own definitions. Before AI can summarize or forecast anything, the business needs one agreed metric layer and a reliable intake path for documents.',
    figureCaption: 'Plant, warehouse, quality, and maintenance systems pass through validation into one metric layer, feeding both the daily digest and the weekly pack.',
    caseSlug: 'plant-operations-reporting',
    applications: [
      { title: 'Operational reporting', detail: 'Assemble consistent daily and weekly summaries from shift logs, quality notes, and production records.' },
      { title: 'Supplier document processing', detail: 'Extract key fields from purchase orders, invoices, certificates, and shipping documents.' },
      { title: 'Supply chain analysis', detail: 'Highlight late shipments, quantity discrepancies, and recurring vendor issues across sites.' },
      { title: 'Process monitoring', detail: 'Surface out-of-range readings and cycle-time changes for supervisor review.' },
      { title: 'Internal knowledge management', detail: 'Give shift leads searchable access to procedures, maintenance notes, and troubleshooting guides.' },
    ],
    consideration:
      'Operational recommendations remain tied to traceable source records and established plant, quality, and safety procedures. Supervisors own the decision.',
    visual: 'manufacturing',
  },
  {
    id: 'technology-saas',
    title: 'Technology & SaaS',
    shortTitle: 'Technology & SaaS',
    summary: 'AI features embedded in the product, the support desk, and the internal engineering workflow — with evaluation and cost limits built in.',
    entryPoint: 'In-product assistance, support operations, and internal documentation',
    context:
      'Software companies are under pressure to add AI features quickly, often before they have decided how to evaluate them, cap cost, or handle provider failures. The engineering team also has its own use cases: documentation search, ticket preparation, release notes, and internal tooling. The work that pays off is unglamorous — narrow features with a clear contract, a test set, and a fallback path.',
    figureCaption: 'A single gateway connects product surfaces to models and internal data, keeping evaluation, cost, and fallback in one place.',
    caseSlug: 'service-desk-agent-approval',
    applications: [
      { title: 'In-product AI features', detail: 'Add grounded assistance, summarization, or search to an existing product through a narrow internal contract.' },
      { title: 'Support operations', detail: 'Equip support agents with context-aware drafts, order or account lookup, and knowledge retrieval.' },
      { title: 'Internal service desk', detail: 'Prepare tickets, gather context, and draft resolutions with approvals around write actions.' },
      { title: 'Documentation and knowledge', detail: 'Connect docs, tickets, and release notes into a searchable, cited resource for teams and customers.' },
      { title: 'API-based automation', detail: 'Coordinate routine operational tasks across development, billing, and business systems.' },
    ],
    consideration:
      'Feature design accounts for evaluation, usage limits, latency, and failure states as carefully as model selection. Every provider dependency needs a fallback and a cost ceiling.',
    visual: 'technology',
  },
  {
    id: 'business-administrative',
    title: 'Business & Administrative Services',
    shortTitle: 'Business & Administrative Services',
    summary: 'Invoice, email, reporting, and coordination work that keeps an organization running — handled with fewer handoffs and clearer ownership.',
    entryPoint: 'Invoice intake, email triage, and recurring reporting',
    context:
      'Administrative teams are the connective tissue of an organization: they route messages, chase approvals, process invoices, and compile the reports everyone else reads. The work is high-volume and often interrupted, which makes it a strong candidate for well-scoped automation. The boundary matters too — anything that affects an external party or a payment should still pass a person.',
    figureCaption: 'Incoming documents and messages are classified, matched to records, and either completed or routed to an owner with the context attached.',
    caseSlug: 'invoice-intake-shared-services',
    applications: [
      { title: 'Invoice and document processing', detail: 'Capture, classify, and route incoming documents with an owner for each exception.' },
      { title: 'Email workflow automation', detail: 'Triage routine messages, extract requests, and prepare drafts for staff review.' },
      { title: 'Internal knowledge search', detail: 'Answer procedural questions from approved internal documentation with citations.' },
      { title: 'Recurring reporting', detail: 'Compile status summaries from established sources and flag what changed.' },
      { title: 'Task orchestration', detail: 'Coordinate multi-step requests with clear ownership, deadlines, and escalation.' },
    ],
    consideration:
      'Start with high-volume, low-ambiguity tasks and define approval gates before automating anything that affects payments, customers, or external parties.',
    visual: 'business',
  },
];
