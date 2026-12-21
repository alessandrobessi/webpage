// Site content. Edit facts here; components only handle presentation.
// Every entry below must be verified by the owner before publication.

export const links = {
  site: 'https://alessandrobessi.com/',
  lab: 'https://www.bessilabs.com/',
  github: 'https://github.com/alessandrobessi/',
  linkedin: 'https://www.linkedin.com/in/alessandrobessi',
  scholar: 'https://scholar.google.com/citations?user=4QiUu3AAAAAJ',
};

export const externalLinks = [
  { label: 'Bessi Labs', href: links.lab },
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'Google Scholar', href: links.scholar },
];

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Research', href: '#research' },
  { label: 'Bessi Labs', href: '#lab' },
];

export const topics = ['Go', 'Linux', 'Valkey', 'Kubernetes'];

export const work = [
  {
    title: 'Low-latency transaction processing',
    role: 'Design and development · Nextbit',
    description:
      'Designed and developed a Go-based dispatcher for credit-card transaction processing. The system routes transactions to AI fraud-detection engines. Designed and provisioned the supporting AWS ECS infrastructure with Auto Scaling using AWS CloudFormation.',
    topics: ['Go', 'Transaction processing', 'AWS ECS', 'Infrastructure as Code'],
  },
  {
    title: 'Transaction-monitoring infrastructure',
    role: 'Deployment and evaluation · Nextbit',
    description:
      'Deployed a Valkey-based application cache on Kubernetes for transaction monitoring. Evaluated resource sizing, data models and a sorted-set strategy to identify stale monitoring records without full keyspace scans.',
    topics: ['Valkey', 'Kubernetes', 'Data modeling', 'Capacity planning'],
  },
];

export const experience = [
  {
    org: 'Nextbit',
    title: 'Artificial Intelligence Expert',
    period: 'March 2017 – Present',
    summary: 'Enterprise software, transaction processing and data infrastructure.',
    points: [
      'Designed and developed a Go-based transaction dispatcher for credit-card fraud-detection systems.',
      'Designed and provisioned the supporting AWS ECS infrastructure using Auto Scaling and AWS CloudFormation.',
      'Deployed a Valkey application cache on Kubernetes and evaluated resource sizing and data models.',
      'Evaluated ordered-index strategies for identifying stale monitoring records.',
      'Coordinate technical activities and translate business and operational requirements into engineering decisions.',
      'Contribute to enterprise applied AI and data-driven software solutions.',
    ],
  },
  {
    org: 'Negentro',
    title: 'Artificial Intelligence Expert',
    period: 'June 2025 – Present',
    summary:
      'Contribute to go-to-market strategy for HEI through customer-segment analysis, market positioning and research on potential partners and channels.',
    points: [],
  },
  {
    org: 'Information Sciences Institute (USC)',
    title: 'Postdoctoral Researcher',
    period: '2016 – 2017 · California, USA',
    summary:
      'Studied information diffusion, misinformation and automated accounts in online social networks using statistical and network analysis methods.',
    points: [],
  },
  {
    org: 'IMT School for Advanced Studies Lucca',
    title: 'Visiting Research Fellow',
    period: 'April 2014 – August 2016',
    summary: '',
    points: [],
  },
  {
    org: 'University of Florence',
    title: 'Research Assistant',
    period: '2010 – 2013',
    summary: '',
    points: [],
  },
];

// Verified against the Google Scholar profile, Crossref and arXiv on 2026-12-21.
export const publications = [
  {
    title: 'The spreading of misinformation online',
    authors: 'M. Del Vicario, A. Bessi, F. Zollo, F. Petroni, A. Scala, G. Caldarelli, H. E. Stanley, W. Quattrociocchi',
    venue: 'Proceedings of the National Academy of Sciences 113(3)',
    year: 2016,
    href: 'https://doi.org/10.1073/pnas.1517441113',
  },
  {
    title: 'Science vs Conspiracy: Collective Narratives in the Age of Misinformation',
    authors: 'A. Bessi, M. Coletto, G. A. Davidescu, A. Scala, G. Caldarelli, W. Quattrociocchi',
    venue: 'PLOS ONE 10(2)',
    year: 2015,
    href: 'https://doi.org/10.1371/journal.pone.0118093',
  },
  {
    title: 'Viral Misinformation: The Role of Homophily and Polarization',
    authors: 'A. Anagnostopoulos, A. Bessi, G. Caldarelli, M. Del Vicario, F. Petroni, A. Scala, F. Zollo, W. Quattrociocchi',
    venue: 'arXiv:1411.2893',
    year: 2014,
    href: 'https://arxiv.org/abs/1411.2893',
  },
];

export const education = [
  {
    degree: 'PhD in Economics and Social Sciences',
    institution: 'IUSS Pavia and Scuola Superiore Sant’Anna (joint programme)',
    period: '2013 – 2016',
  },
];

export const labWorks = [
  {
    title: 'Thinking in Cycles',
    description: 'A mental model for Linux performance.',
    href: 'https://github.com/alessandrobessi/thinking-in-cycles',
  },
  {
    title: 'Thinking in Packets',
    description: 'A mental model for computer networks.',
    href: 'https://github.com/alessandrobessi/thinking-in-packets',
  },
  {
    title: 'Fast Linear Regression',
    description: 'Linear regression implemented in C.',
    href: 'https://github.com/alessandrobessi/fast-linear-regression',
  },
];
