export type ServiceFigureVariant = 'consulting' | 'custom-development' | 'cloud-infrastructure' | 'integration' | 'advisory';

export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  overview: string;
  figure: ServiceFigureVariant;
  figureCaption: string;
  problems: string[];
  scope: string[];
  approach: string[];
  deliverables: string[];
  outcomes: string[];
  audience: string;
  startingPoint: string;
}

export const services: Service[] = [
  {
    id: 'consulting',
    number: '01',
    title: 'AI Consulting & Strategy',
    tagline: 'A short, evidence-based answer to “where should we start with AI — and where should we not?”',
    overview:
      'Most leadership teams do not need another AI roadmap template. They need to know which two or three processes are worth fixing, what data and access they require, and what a realistic first release looks like. We run a focused assessment with the people doing the work and return a written recommendation with costs, risks, and a sequenced plan.',
    figure: 'consulting',
    figureCaption: 'Candidates are plotted on impact and feasibility, then sequenced into a first release and a watching brief. The point of the map is to say no to most of it.',
    problems: [
      'Every department wants to pilot a different tool; there is no shared priority.',
      'Leadership cannot tell a credible use case from a polished demo.',
      'Data and access gaps surface only after a build has started.',
    ],
    scope: [
      'Stakeholder interviews across operations, IT, finance, and the executive sponsor',
      'Process walkthroughs using recent examples of the actual work',
      'Opportunity shortlist scored on impact, feasibility, data readiness, and risk',
      'System, data, and permission readiness review',
      'A written roadmap with a first-release scope and explicit exclusions',
      'Evaluation criteria and governance guardrails for the first release',
    ],
    approach: [
      'Start with a small set of processes, not a catalogue of technologies.',
      'Collect recent examples and baseline volume, cycle time, and error or rework rates.',
      'Score each option against impact, feasibility, integration effort, and risk.',
      'Review the shortlist with leadership and agree what not to do this year.',
    ],
    deliverables: [
      'Opportunity shortlist with scoring',
      'Readiness findings: data, systems, access, skills',
      'First-release scope and phased roadmap memo',
    ],
    outcomes: [
      'A ranked shortlist with one recommended first release.',
      'A clear view of data, integration, and policy prerequisites.',
      'A cost and risk picture leadership can act on.',
    ],
    audience: 'Leadership, operations, and IT teams that have AI on the agenda but no agreed first project.',
    startingPoint: 'A single-process diagnostic: two or three working sessions plus a written readout.',
  },
  {
    id: 'custom-development',
    number: '02',
    title: 'Custom AI Application Development',
    tagline: 'Purpose-built tools for workflows that packaged products refuse to fit.',
    overview:
      'Some work is too specific for an off-the-shelf assistant: a review desk that checks three systems, a field team that works from photos, a finance team with a fourteen-step exception process. We design and build the application around that workflow, including the points where the user takes over.',
    figure: 'custom-development',
    figureCaption: 'A narrow first release: the assistant prepares, the reviewer decides, and every correction is recorded for evaluation.',
    problems: [
      'Staff copy data between systems because no tool owns the whole workflow.',
      'A notebook prototype works for five users but not for two hundred.',
      'The process needs custom roles, approvals, and an audit trail that generic tools do not provide.',
    ],
    scope: [
      'Workflow and user research with the team who will use the application',
      'Interface and interaction design, including review and exception states',
      'Application build: web interface, API layer, background jobs',
      'Retrieval, extraction, or model integration where the task needs it',
      'Evaluation harness, feedback capture, and quality reporting',
      'Deployment, documentation, and handover training',
    ],
    approach: [
      'Pick one narrow task with a measurable finish line.',
      'Prototype with real records and real reviewers in the first week.',
      'Build evaluation checks before adding features.',
      'Harden access, error handling, and observability, then train the team and hand over.',
    ],
    deliverables: [
      'Working application with review and exception states',
      'Evaluation set, test results, and quality dashboard',
      'Runbook, handover documentation, and a team training session',
    ],
    outcomes: [
      'An application that matches how the team actually works.',
      'An evaluation set and review process the team owns.',
      'Maintainable code and documentation for the next iteration.',
    ],
    audience: 'Operations and product teams whose workflow is specific, high-volume, or poorly served by packaged tools.',
    startingPoint: 'A single-task pilot built around one team and one data source.',
  },
  {
    id: 'cloud-infrastructure',
    number: '03',
    title: 'Cloud & AI Infrastructure',
    tagline: 'A boring, dependable foundation for AI features — so the interesting work does not break on bad plumbing.',
    overview:
      'AI features fail on operational details: keys in the wrong place, no separation between environments, surprises on the provider bill, no way to see what a model did at two in the morning. We design a right-sized cloud setup for AI workloads, with clear boundaries, cost visibility, and deployment practices your team can run.',
    figure: 'cloud-infrastructure',
    figureCaption: 'A right-sized topology: application, gateway, storage, and providers separated, with secrets and observability given their own path.',
    problems: [
      'Prototypes run on personal API keys and shared drives.',
      'Nobody can tell which workload is driving usage or cost.',
      'Model access, data storage, and application logic are tangled together.',
    ],
    scope: [
      'Environment and account architecture for production, staging, and development',
      'AI provider access, gateway, quotas, and fallback configuration',
      'Storage, indexing, backup, and retention design',
      'Secrets management, service identity, and access boundaries',
      'Logging, tracing, alerting, and cost dashboards',
      'Deployment pipeline, rollback procedure, and on-call runbook',
    ],
    approach: [
      'Review the current cloud footprint, policies, and team skills before proposing tools.',
      'Keep the architecture minimal; use managed services where they remove operational load.',
      'Put spend limits, alerts, and resource tags in place early.',
      'Test a provider outage and a credential rotation before launch.',
    ],
    deliverables: [
      'Architecture diagram and environment plan',
      'Gateway, secrets, logging, and cost-alert configuration',
      'Deployment runbook and incident checklist',
    ],
    outcomes: [
      'Repeatable environments and deployments.',
      'Per-workflow cost and usage visibility.',
      'Clear ownership of keys, data, and model access.',
    ],
    audience: 'Technology teams preparing an AI feature for production, or cleaning up an experiment that outgrew its setup.',
    startingPoint: 'A readiness review of the current environment with a prioritized fix list.',
  },
  {
    id: 'integration',
    number: '04',
    title: 'System Integration & API Development',
    tagline: 'Make AI features work inside the systems your team already uses.',
    overview:
      'The difference between an AI demo and a useful product is usually integration. We build the connectors, APIs, and event flows that let AI read from and write to CRM, ERP, service desks, document stores, and identity systems — with retries, scoped permissions, and an audit trail.',
    figure: 'integration',
    figureCaption: 'One versioned contract per integration, with retries and failure states designed before the first write-back is enabled.',
    problems: [
      'AI output sits in a separate tool and is pasted back by hand.',
      'Each integration is bespoke, so every new feature costs as much as the last.',
      'Permissions and audit requirements differ across connected systems.',
    ],
    scope: [
      'API design and versioned data contracts',
      'Connectors for CRM, ERP, service desk, document stores, and warehouse',
      'Authentication, SSO, and scoped service identity',
      'Webhook and event-driven triggers',
      'Idempotency, retries, monitoring, and failure handling',
      'Integration documentation and ownership map',
    ],
    approach: [
      'Inventory systems, APIs, owners, and auth constraints first.',
      'Define one versioned contract per integration and keep it narrow.',
      'Build with idempotency, retries, and clear failure states from the start.',
      'Test against the systems’ real rate limits and outage behavior.',
    ],
    deliverables: [
      'Integration map and data contracts',
      'Connectors and API endpoints with tests',
      'Monitoring, retry policy, and operations runbook',
    ],
    outcomes: [
      'AI features embedded in the tools staff already use.',
      'No duplicate entry between connected systems.',
      'Reusable connectors for the next use case.',
    ],
    audience: 'Organizations with an established software stack and a workflow that crosses two or more systems.',
    startingPoint: 'One read-only integration into a single system, then one approved write-back.',
  },
  {
    id: 'advisory',
    number: '05',
    title: 'Technology Advisory',
    tagline: 'An independent technical view for decisions that are hard to reverse.',
    overview:
      'Build or buy? Which model provider? Is this vendor’s architecture sound? How do we set a usage policy people will actually follow? We provide short written advisory engagements and ongoing reviews for teams that need a second opinion before committing.',
    figure: 'advisory',
    figureCaption: 'Options are compared on the criteria that matter to the business, with the trade-offs written down before a decision is made.',
    problems: [
      'Major platform decisions are made on the strength of vendor demos.',
      'Architecture and AI usage policies lag behind what teams already do.',
      'A build is underway and nobody outside the delivery team has reviewed the design.',
    ],
    scope: [
      'Architecture and design reviews',
      'Build-versus-buy and vendor evaluation',
      'AI usage policy and governance drafting',
      'Evaluation and quality assurance design',
      'Quarterly roadmap and portfolio reviews',
      'Second-opinion reviews of active initiatives',
    ],
    approach: [
      'Read the design documents, code, and contracts before the first meeting.',
      'Interview the team that has to run the thing, not only the team that bought it.',
      'Write findings with evidence, trade-offs, and a clear recommendation.',
      'Stay involved at agreed checkpoints instead of dropping a report and leaving.',
    ],
    deliverables: [
      'Review memo with findings, risks, and recommendation',
      'Decision matrix or usage policy draft',
      'Follow-up checkpoint plan',
    ],
    outcomes: [
      'A written, evidence-backed second opinion.',
      'Decision criteria the team can reuse.',
      'Fewer reversals caused by missed constraints.',
    ],
    audience: 'CTOs, IT leaders, and program owners managing AI initiatives or vendor commitments.',
    startingPoint: 'A two-session architecture or vendor review with a written memo.',
  },
];

export const deliveryMethodology = [
  { step: 'Discovery', detail: 'Understand the business goal, the people, and how the work moves today.', output: 'Current-state map, baseline measures, and a one-page brief.' },
  { step: 'Planning', detail: 'Define scope, architecture, data needs, interfaces, and acceptance criteria.', output: 'Written scope, solution sketch, and test plan built from real cases.' },
  { step: 'Development', detail: 'Build and review the solution in short increments against the test set.', output: 'Working increment, evaluation results, and a review demo.' },
  { step: 'Integration', detail: 'Connect with existing systems, identity, and operational workflows.', output: 'Live integration, permissions check, and monitoring dashboard.' },
  { step: 'Optimization', detail: 'Measure outcomes, refine behavior, and plan the next stage with evidence.', output: 'Monthly review, runbook updates, and a prioritized backlog.' },
];
