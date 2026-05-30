import type { Address, DigitalFeature, FooterLinkGroup, Insight, Solution } from '../types/content'

export const trustedLogoNames = ['shells', 'smartfinder', 'zoomerr', 'artvenue', 'kontrastr', 'waves'] as const

export const solutions: Solution[] = [
  {
    icon: 'core.svg',
    title: 'Core Banking CB7',
    body: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    icon: 'digital.svg',
    title: 'Digital Banking N7',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
  {
    icon: 'open.svg',
    title: 'Open Banking',
    body: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
  },
  {
    icon: 'loan.svg',
    title: 'Loan Origination System',
    tag: 'NBFC',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
  {
    icon: 'loan-manage.svg',
    title: 'Loan Management System',
    tag: 'NBFC',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
]

export const coreFeatures: string[] = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)',
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
]

export const digitalFeatures: DigitalFeature[] = [
  {
    title: 'Fully compliant with regulatory requirement',
    body: "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.",
    points: ['Pre-integrated Security System', 'Fully Compliant With Regulatory Requirement', 'Digitally Connected Core'],
  },
  {
    title: 'No legacy IT systems',
    body: 'Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.',
    points: ['Adaptive & Intelligent API monetization', 'Ambient User Experience', 'Cloud-native With lower TCO'],
  },
  {
    title: 'No traditional branches',
    body: 'Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.',
    points: ['Branchless & Paperless Banking', 'Digital Transformation Capability', 'Optimized, Adoptable and Scalable'],
  },
]

export const insights: Insight[] = [
  { title: 'How to transition from a traditional to a digital bank', author: 'David Grohl', date: '17/08/24' },
  { title: 'How to transition from a traditional to a digital bank', author: 'David Grohl', date: '17/08/24' },
  { title: 'How to transition from a traditional to a digital bank', author: 'David Grohl', date: '17/08/24' },
]

export const addresses: Address[] = [
  {
    city: 'London',
    address: 'Linktia Infosystems Ltd - CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.',
  },
  {
    city: 'Dubai',
    address: 'Linktia Infosystems Ltd - CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates',
  },
  {
    city: 'London',
    address: 'Linktia Infosystems Ltd - CB7,Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India',
  },
]

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Solutions',
    links: ['Core Banking CB7', 'Digital Banking N7', 'Open Banking', 'Loan Origination System', 'Loan Management System', 'Digital Transformation'],
  },
  {
    title: 'N7 Banking',
    links: ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Core Team', 'Brand Center'],
  },
  {
    title: 'Our Socials',
    links: ['LinkedIn', 'X'],
  },
]
