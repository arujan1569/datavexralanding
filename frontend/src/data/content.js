// All prices and plan limits are configurable demonstration values.
// No payment is processed by this landing page.

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Demo', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const CONTACT_EMAIL = 'contact@datavexra.com';
export const SUPPORT_EMAIL = 'support@datavexra.com';

export const featureList = [
  {
    key: 'sources',
    title: 'Data Source Management',
    text: 'One structured record per warehouse, API or file source.',
    cta: 'Explore data sources',
    details: [
      'Track owner, environment, system type and access notes',
      'Tag production, staging and archive sources cleanly',
      'Link each source directly to downstream pipelines',
    ],
    icon: 'Database',
    image: '/images/data-source-management.webp',
    imageAlt: 'Team reviewing data sources connected across a shared network',
  },
  {
    key: 'pipelines',
    title: 'Pipeline Configuration',
    text: 'Track stages, schedules and changes in one place.',
    cta: 'Explore pipeline config',
    details: [
      'Document extract, transform and load stages clearly',
      'Record run schedules, dependencies and retries',
      'Keep a full change history for team reviews',
    ],
    icon: 'GitBranch',
    image: '/images/pipeline-configuration.webp',
    imageAlt: 'Glowing data pipeline infrastructure representing configured pipeline stages',
  },
  {
    key: 'history',
    title: 'Execution History',
    text: 'Review every run status, duration and outcome at a glance.',
    cta: 'Explore execution history',
    details: [
      'Log start time, duration and processed record counts',
      'Spot failed or delayed runs across every pipeline',
      'Compare recent outcomes against historical baselines',
    ],
    icon: 'History',
    image: '/images/execution-history.webp',
    imageAlt: 'Analyst reviewing pipeline execution history reports and charts',
  },
  {
    key: 'quality',
    title: 'Data Quality Checks',
    text: 'Keep validation pass and fail results tied to each rule.',
    cta: 'Explore quality checks',
    details: [
      'Define null, uniqueness, freshness and schema rules',
      'Tie every check outcome directly to the pipeline run',
      'Surface failing checks before they affect reports',
    ],
    icon: 'ShieldCheck',
    image: '/images/data-quality-checks.webp',
    imageAlt: 'Analyst reviewing data quality dashboards and validation reports',
  },
  {
    key: 'incidents',
    title: 'Incident Management',
    text: 'Assign owners, log fixes and close issues cleanly.',
    cta: 'Explore incident tracking',
    details: [
      'Open an incident directly from any failed run or check',
      'Assign an owner and track investigation notes',
      'Close issues with root cause and corrective actions',
    ],
    icon: 'AlertTriangle',
    image: '/images/incident-management.webp',
    imageAlt: 'Data team monitoring dashboards during incident response',
  },
  {
    key: 'reporting',
    title: 'Operational Reporting',
    text: 'Visual run trends and quality summaries for every review.',
    cta: 'Explore reporting',
    details: [
      'Summarize weekly run health and pass-rate trends',
      'Track open vs. resolved incidents across teams',
      'Share concise reliability snapshots with stakeholders',
    ],
    icon: 'BarChart3',
    image: '/images/operational-reporting.webp',
    imageAlt: 'Analyst reviewing operational reporting charts and printed summaries',
  },
];

export const steps = [
  {
    title: 'Register sources',
    text: 'Catalog every data source in one shared hub.',
    duration: '~5 min setup',
    summary:
      'Start by creating a single, searchable inventory for every database, API, warehouse and file source your team depends on.',
    details: [
      'Capture source name, system type, environment and owner',
      'Group sources by production, staging or analytics teams',
      'Store access notes and connection metadata safely in one record',
      'Eliminate duplicate spreadsheets across engineering squads',
    ],
    outcome: 'One trusted catalog of every data source with clear ownership.',
    image: '/images/register-sources.webp',
    imageAlt: 'Databases, cloud APIs and file sources connected to one catalog',
  },
  {
    title: 'Map pipelines',
    text: 'Configure workflows, schedules and dependencies.',
    duration: '~10 min setup',
    summary:
      'Connect your registered sources to clear pipeline records so everyone understands how data flows from extract to load.',
    details: [
      'Document extract, transform and load stages step by step',
      'Set run schedules, SLAs and retry expectations',
      'Map upstream and downstream dependencies between pipelines',
      'Track configuration edits with a clear change history',
    ],
    outcome: 'End-to-end visibility into how every pipeline moves data.',
    image: '/images/map-pipelines.webp',
    imageAlt: 'Pipeline stages and dependencies mapped in a connected workflow',
  },
  {
    title: 'Check quality',
    text: 'Track run histories and validation rules automatically.',
    duration: 'Every run',
    summary:
      'Attach validation rules directly to each pipeline so every run records both operational status and data health.',
    details: [
      'Log start time, duration, status and record counts per run',
      'Record pass/fail results for null, unique, schema and freshness checks',
      'Spot anomalies and recurring failures across historical runs',
      'Keep audit-ready quality indicators tied to each rule',
    ],
    outcome: 'Continuous confidence in run stability and data accuracy.',
    image: '/images/check-quality.webp',
    imageAlt: 'Quality validation shield checking data flowing through a pipeline',
  },
  {
    title: 'Resolve issues',
    text: 'Coordinate fixes and close incidents fast.',
    duration: 'Real-time',
    summary:
      'When a run fails or a quality check drops, open a structured incident right away so nothing slips through chat threads.',
    details: [
      'Create an incident linked directly to the affected pipeline run',
      'Assign an owner and record investigation updates in one timeline',
      'Document root cause and corrective actions before closing',
      'Roll completed incidents into weekly reliability summaries',
    ],
    outcome: 'Faster triage, accountable fixes and fewer repeat failures.',
    image: '/images/resolve-issues.webp',
    imageAlt: 'Failed pipeline stage identified and resolved in a data workflow',
  },
];

export const reviews = [
  {
    key: 'priya',
    name: 'Priya Nair',
    role: 'Head of Data Engineering',
    company: 'Northstar Analytics',
    image: '/images/client-1.webp',
    width: 128,
    height: 160,
    rating: 5,
    quote:
      'We cut incident triage time in half by keeping pipeline configs, quality checks and ownership in one place.',
  },
  {
    key: 'daniel',
    name: 'Daniel Brooks',
    role: 'Staff Data Engineer',
    company: 'LedgerFlow',
    image: '/images/client-2.webp',
    width: 128,
    height: 192,
    rating: 5,
    quote:
      'No more hunting across spreadsheets and logs when a daily load fails. The execution timeline gives instant clarity.',
  },
  {
    key: 'marcus',
    name: 'Marcus Reed',
    role: 'Analytics Platform Lead',
    company: 'Helios Retail',
    image: '/images/client-3.webp',
    width: 128,
    height: 97,
    rating: 5,
    quote:
      'Simple enough for our whole team to adopt on day one, and structured enough for weekly reliability reviews.',
  },
];

export const plans = [
  {
    key: 'starter',
    name: 'Starter',
    monthly: 19,
    yearly: 15,
    paymentLinks: {
      monthly: 'https://buy.stripe.com/test_9B614p1A2dlN3PAcXXgw000',
      yearly: 'https://buy.stripe.com/test_28EeVfceG1D5gCmaPPgw002',
    },
    description: 'For small teams documenting their first pipelines.',
    features: [
      'Up to 5 registered pipelines',
      '3 data sources',
      '2 team members',
      'Basic quality records',
      'Execution history',
    ],
  },
  {
    key: 'professional',
    name: 'Professional',
    monthly: 49,
    yearly: 39,
    recommended: true,
    paymentLinks: {
      monthly: 'https://buy.stripe.com/test_00w5kF3Ia5Tl5XI5vvgw001',
      yearly: 'https://buy.stripe.com/test_8x2dRb3IabdFbi22jjgw003',
    },
    description: 'For data teams managing several sources and incidents.',
    features: [
      'Up to 25 registered pipelines',
      '15 data sources',
      '10 team members',
      'Expanded quality checks',
      'Incident management',
      'Operational reporting',
    ],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    custom: true,
    description: 'For organizations with multiple environments and compliance needs.',
    features: [
      'Custom pipeline and data source limits',
      'Multi-environment management',
      'Advanced access controls',
      'Expanded reporting',
      'Enterprise support',
    ],
  },
];
