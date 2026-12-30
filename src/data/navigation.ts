export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const SITE = {
  name: 'VITARICHAI',
  domain: 'vitarichai.com',
  url: 'https://vitarichai.com',
  tagline: 'Make Intelligence Work for Your Business.',
  brandStatement: 'Intelligent Technology. Practical Innovation. Business Transformation.',
  address: {
    street: '131 Continental Drive, Suite 305',
    city: 'Newark, DE 19713',
    country: 'United States',
  },
  demoPhone: '+1 (302) 555-0148',
  phoneNote: 'Fictional demonstration number — not an operational business line.',
  email: 'hello@vitarichai.com',
  emailNote: 'Suggested address — verify domain mail setup before publishing.',
} as const;

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'AI Workflow Automation', href: '/solutions/ai-automation', description: 'Document intake, routing, and approvals' },
      { label: 'Generative AI Applications', href: '/solutions/generative-ai', description: 'Cited answers from internal knowledge' },
      { label: 'AI Agent Solutions', href: '/solutions/ai-agents', description: 'Bounded tasks with human approval' },
      { label: 'Data Intelligence', href: '/solutions/data-intelligence', description: 'Shared metrics, pipelines, exception digests' },
      { label: 'Enterprise AI Integration', href: '/solutions/enterprise-integration', description: 'CRM, ERP, service desk, and identity' },
    ],
  },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Case Studies', href: '/cases' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
];

export const footerColumns = [
  {
    title: 'Solutions',
    links: [
      { label: 'AI Workflow Automation', href: '/solutions/ai-automation' },
      { label: 'Generative AI Applications', href: '/solutions/generative-ai' },
      { label: 'AI Agent Solutions', href: '/solutions/ai-agents' },
      { label: 'Data Intelligence', href: '/solutions/data-intelligence' },
      { label: 'Enterprise AI Integration', href: '/solutions/enterprise-integration' },
      { label: 'All solutions', href: '/solutions' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'AI Consulting & Strategy', href: '/services#consulting' },
      { label: 'Custom AI Applications', href: '/services#custom-development' },
      { label: 'Cloud & AI Infrastructure', href: '/services#cloud-infrastructure' },
      { label: 'Integration & API Development', href: '/services#integration' },
      { label: 'Technology Advisory', href: '/services#advisory' },
      { label: 'Delivery methodology', href: '/services#methodology' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Financial & Professional', href: '/industries#financial-professional' },
      { label: 'Retail & E-commerce', href: '/industries#retail-ecommerce' },
      { label: 'Healthcare & Life Sciences', href: '/industries#healthcare-life-sciences' },
      { label: 'Manufacturing & Supply Chain', href: '/industries#manufacturing-supply-chain' },
      { label: 'Technology & SaaS', href: '/industries#technology-saas' },
      { label: 'Business & Administrative', href: '/industries#business-administrative' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Case studies', href: '/cases' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];
