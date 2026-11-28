/**
 * Services & Pricing page — content supplied by George (2026-11-28 brief), published as written.
 * Headings use sentence case to match the site; package and plan names stay as given.
 * Essential's monthly management aligned to the Care plan ($349; was $299 in the brief), approved by George 2026-11-28.
 */
export const PRICING = {
  meta: {
    title: 'Stackproof AI | AI Automation Services & Pricing',
    description: 'Explore Stackproof AI automation services and pricing. Discover intelligent business automation, CRM integration, AI agents, and operational solutions for growing businesses.',
  },
  hero: {
    label: 'Services & Pricing',
    title: 'Turn your business operations into your competitive advantage.',
    sub: 'Stackproof AI designs and implements intelligent automation systems that reduce repetitive work, streamline business operations, improve lead management, and help businesses scale more efficiently.',
    primary: 'Book a Free Assessment',
    secondary: 'Explore Our Services',
    support: 'Practical AI automation. Connected business systems. Measurable operational improvements.',
  },
  services: {
    label: 'Our services',
    title: 'What we build.',
    items: [
      { name: 'Lead Intelligence & CRM Automation', points: ['Lead capture and organization.', 'Lead qualification and scoring.', 'CRM synchronization.', 'Automated lead routing.', 'Pipeline visibility.'] },
      { name: 'Follow-Up Intelligence', points: ['Follow-up reminders.', 'AI-assisted response drafting.', 'Lead engagement workflows.', 'Sales task automation.'] },
      { name: 'Sales Operations Automation', points: ['Pipeline management.', 'Automated task creation.', 'Sales activity tracking.', 'Operational reporting.'] },
      { name: 'Client Onboarding Automation', points: ['Client intake workflows.', 'Document collection.', 'Welcome sequences.', 'Internal task assignments.'] },
      { name: 'AI Agents & Business Assistants', points: ['Specialized AI agents.', 'Knowledge-based assistance.', 'Controlled business workflows.', 'Human approval and escalation.'] },
      { name: 'Business Intelligence & Reporting', points: ['Automated reporting.', 'Operational dashboards.', 'Workflow performance tracking.', 'Business insights.'] },
    ],
  },
  packages: {
    label: 'Implementation packages',
    title: 'Choose your starting point.',
    intro: 'One-time implementation fees in USD. Monthly management is a separate, optional service.',
    popular: 'Most popular',
    includes: 'Includes',
    monthly: 'Monthly management',
    items: [
      {
        name: 'Essential Automation', price: '$1,497', priceNote: 'one-time implementation',
        forWho: 'For small businesses beginning their automation journey.',
        includes: ['Workflow discovery.', 'One primary automation system.', 'Up to three standard integrations.', 'Basic AI-assisted processing.', 'Error notifications.', 'Execution logging.', 'Testing and deployment.', 'Documentation and handover.', '14-day post-launch defect support.'],
        monthly: '$349/month', plan: 'Care plan', cta: 'Get Started', featured: false,
      },
      {
        name: 'Growth Automation', price: '$4,497', priceNote: 'one-time implementation',
        forWho: 'For growing businesses that need connected systems and improved operational efficiency.',
        includes: ['Business workflow assessment.', 'Up to five connected workflows.', 'CRM integration and synchronization.', 'Lead qualification and routing.', 'Follow-up preparation.', 'Human approval controls.', 'AI-assisted operations.', 'Error monitoring and reporting.', 'Team training.', 'Documentation.', '30-day post-launch defect support.'],
        monthly: '$899/month', plan: 'Growth Care plan', cta: 'Build My Automation System', featured: true,
      },
      {
        name: 'Scale Operations', price: '$9,997', pricePrefix: 'Starting at', priceNote: 'implementation',
        forWho: 'For established businesses requiring more advanced automation infrastructure.',
        includes: ['Multi-department workflow assessment.', 'Eight or more connected workflows, subject to scope.', 'Advanced CRM and database integration.', 'Multiple AI agents where appropriate.', 'Cross-department automation.', 'Permission and approval controls.', 'Monitoring and reporting.', 'Staff onboarding.', 'Recovery planning.', 'Documentation.', '60-day post-launch defect support.'],
        monthly: 'Starting at $1,999/month', plan: 'Operations Partner plan', cta: 'Discuss My Project', featured: false,
      },
      {
        name: 'Operations Transformation', price: '$15,000–$35,000+', priceNote: 'implementation',
        forWho: 'For mid-market companies seeking broader operational transformation.',
        includes: ['Comprehensive operational discovery.', 'Custom multi-workflow architecture.', 'CRM and database integrations.', 'Multiple AI-assisted processes.', 'Cross-department orchestration.', 'Role-based access controls.', 'Approval architecture.', 'Monitoring and error recovery.', 'Operational reporting.', 'Staff training.', 'Documentation.', 'Deployment and acceptance testing.', '60-day post-launch defect support.'],
        monthly: '$2,500–$5,000/month, depending on scope', monthlyLabel: 'Monthly managed operations', plan: 'Managed Operations plan', cta: 'Request a Custom Proposal', featured: false,
      },
    ],
  },
  plans: {
    label: 'Monthly management plans',
    title: 'Keep your systems running and improving.',
    intro: 'Implementation and ongoing management are separate services. Choose a plan after launch, or none at all.',
    items: [
      { name: 'Care', price: '$349', per: '/month', points: ['Workflow monitoring.', 'Routine maintenance.', 'Minor fixes.', 'Up to five monitored workflows.', 'Standard support.'] },
      { name: 'Growth Care', price: '$899', per: '/month', points: ['Up to 15 monitored workflows.', 'Six engineering hours monthly.', 'Workflow optimization.', 'Integration maintenance.', 'Priority support.'] },
      { name: 'Operations Partner', price: '$1,999', per: '/month', points: ['Up to 20 engineering hours monthly.', 'Advanced workflow monitoring.', 'Optimization and improvements.', 'Operational reporting.', 'Priority support.'] },
      { name: 'Managed Operations', price: '$2,500–$5,000', per: '/month', points: ['Custom managed automation.', 'Defined engineering allocation.', 'Advanced monitoring.', 'Reporting and governance.', 'Agreed service levels.', 'Ongoing operational improvements.'] },
    ],
    note: 'Engineering hours, monitored workflow limits, response targets, and support conditions are defined in the service agreement.',
  },
  industries: {
    label: 'Industry solutions',
    title: 'Built for the way your industry works.',
    note: 'These are administrative automation solutions. AI supports your team; it does not replace professional judgment or provide legal advice.',
    items: [
      { name: 'Real Estate', points: ['Lead qualification.', 'Inquiry routing.', 'CRM updates.', 'Follow-up preparation.', 'Agent task management.'] },
      { name: 'Law Firms', points: ['Client intake.', 'Consultation coordination.', 'Document classification.', 'Client onboarding.', 'Administrative workflows.'] },
      { name: 'Home Services', points: ['Inquiry management.', 'Estimate follow-up.', 'Appointment coordination.', 'Customer notifications.', 'Job administration.'] },
      { name: 'Professional Services', points: ['Lead management.', 'Proposal workflows.', 'Client onboarding.', 'Recurring communications.', 'Reporting.'] },
    ],
  },
  extras: {
    label: 'Additional services',
    title: 'Need just one thing done?',
    items: [
      ['Single workflow automation', 'From $950'],
      ['Advanced CRM integration', 'From $1,500'],
      ['AI chatbot deployment', 'From $1,500'],
      ['Custom AI agent', 'From $2,500'],
      ['AI knowledge base', 'From $1,200'],
      ['Client onboarding automation', 'From $1,500'],
      ['Custom API integration', 'From $1,000'],
      ['Workflow repair and optimization', 'From $350'],
      ['Detailed automation audit', '$497'],
      ['Team training', 'From $500'],
    ] as Array<[string, string]>,
    note: 'All custom services require a scope assessment and written quote.',
  },
  process: {
    label: 'How it works',
    title: 'From first conversation to a running system.',
    steps: [
      { name: 'Discover', text: 'We learn how your business operates and identify opportunities for automation.' },
      { name: 'Design', text: 'We develop a solution architecture based on your business requirements.' },
      { name: 'Implement', text: 'We build, integrate, test, and deploy the approved automation systems.' },
      { name: 'Optimize', text: 'We monitor performance and provide ongoing improvements through an agreed service plan.' },
    ],
  },
  faq: {
    label: 'Pricing FAQ',
    title: 'Questions about services and pricing',
    items: [
      { q: 'Do I need technical experience?', a: 'No. Stackproof AI designs and implements the agreed systems and provides documentation and onboarding.' },
      { q: 'Do I need to change my existing CRM?', a: 'Not necessarily. We assess your existing systems and determine whether they can be integrated.' },
      { q: 'Are software subscriptions included?', a: 'Third-party subscriptions, API usage, hosting, and other external infrastructure costs are separate unless explicitly included in your written proposal.' },
      { q: 'Can I purchase a single automation?', a: 'Yes. Individual services are available, subject to technical assessment.' },
      { q: 'Is ongoing management required?', a: 'Not for every implementation. Ongoing management is available as a separate service.' },
      { q: 'How long does implementation take?', a: 'Timelines depend on project scope, integrations, data quality, and client approvals. A delivery timeline will be provided in the proposal.' },
      { q: 'Can you build custom automation?', a: 'Yes. Custom projects are assessed and quoted based on requirements.' },
      { q: 'Do you guarantee specific financial results?', a: 'No fixed financial outcome is guaranteed. We define project-specific deliverables and acceptance criteria before implementation.' },
    ],
  },
  terms: {
    title: 'Pricing and commercial conditions',
    items: [
      'All prices are starting prices or stated package prices in USD. Final project costs depend on technical complexity, integrations, workflow volume, and business requirements. Third-party subscriptions and usage fees are separate unless specified in the proposal.',
      'Implementation fees and recurring management fees are separate.',
      'Additional development outside the agreed scope requires written approval and may incur additional charges.',
      'Post-launch defect support covers defects against the approved scope, not unlimited new features or changes.',
    ],
  },
  final: {
    title: 'Your business doesn’t need more busywork. It needs better systems.',
    text: 'Let’s identify where automation can make a meaningful difference in your operations.',
    primary: 'Book Your Free Assessment',
    secondary: 'Contact Stackproof AI',
  },
} as const;
