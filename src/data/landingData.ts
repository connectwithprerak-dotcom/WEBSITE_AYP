import { ProblemItem, SolutionCard, WorkflowStep, LiveActivityItem } from '../types';

export const HERO_CHAT_CONVERSATION = [
  {
    id: '1',
    sender: 'customer' as const,
    text: 'Hi, I want to book an appointment.',
    timestamp: '10:42 AM',
  },
  {
    id: '2',
    sender: 'assistant' as const,
    text: "Hello! I'd be happy to help. What service are you looking for?",
    timestamp: '10:42 AM',
  },
  {
    id: '3',
    sender: 'customer' as const,
    text: 'Dental cleaning.',
    timestamp: '10:43 AM',
  },
  {
    id: '4',
    sender: 'assistant' as const,
    text: 'Great. I have availability tomorrow at 11 AM or 3 PM. Which works better?',
    timestamp: '10:43 AM',
  },
  {
    id: '5',
    sender: 'customer' as const,
    text: '11 AM.',
    timestamp: '10:43 AM',
  },
  {
    id: '6',
    sender: 'assistant' as const,
    text: 'Your appointment is confirmed. We look forward to seeing you tomorrow at 11:00 AM!',
    timestamp: '10:43 AM',
  },
];

export const PROBLEMS_DATA: ProblemItem[] = [
  {
    id: 'p1',
    title: 'Missed Enquiries & Forgotten Follow-ups',
    description: 'Over 60% of customer enquiries happen after working hours or during front-desk rushes. When staff forgets to follow up or doesn\'t call back leads who said "I\'ll think about it", prospective clients book with a competitor.',
    stat: '62% Unanswered & Forgotten Leads',
    traditionalFlow: ['Customer says "I\'ll think about it"', 'Staff forgets to follow up or call back', 'Customer schedules with competitor'],
    aypFlow: ['Customer sends enquiry or message', 'AYP replies instantly & sets automated follow-up', 'Appointment booked in calendar automatically'],
  },
  {
    id: 'p2',
    title: 'No Reminders & High No-Shows',
    description: 'When staff doesn\'t remind customers about upcoming appointments or fails to send pre-visit details, no-shows surge and empty calendar slots drain daily business revenue.',
    stat: '30%+ No-Show Rate',
    traditionalFlow: ['Manual phone calls or memory', 'Forgotten appointment reminders & no-shows', 'Empty calendar slots & lost revenue'],
    aypFlow: ['Automated WhatsApp & SMS reminders', 'Instant 1-click confirmation or reschedule', 'Zero missed appointments & full schedule'],
  },
  {
    id: 'p3',
    title: 'Zero Re-Engagement of Inactive Customers',
    description: 'Businesses lose massive revenue when they don\'t contact old customers due for another visit or service checkup. Without automated recall sequences, past clients simply drift away.',
    stat: '35% Customer Loss',
    traditionalFlow: ['No systematic tracking of past clients', 'Old customers never contacted again', 'Lost revenue from inactive clients'],
    aypFlow: ['Automated recall sequences on WhatsApp', 'Personalized 1-click rebooking link', 'Predictable repeat customer growth'],
  },
  {
    id: 'p4',
    title: 'Few Google Reviews & Poor Post-Visit Care',
    description: 'Happy customers rarely leave reviews unless asked, and staff often forgets to ask or send post-service care instructions. Your business misses out on 5-star Google reputation and repeat visits.',
    stat: '90% Clients Never Asked For Reviews',
    traditionalFlow: ['No systematic review request', 'Few Google reviews despite great service', 'Competitors with more reviews win new clients'],
    aypFlow: ['Automated 5-star review request after visit', 'Instant post-service care & instructions sent', 'Surge in positive Google reviews & trust'],
  },
];

export const WHY_IT_MATTERS_STATS = [
  {
    value: '90%',
    label: 'Expect Instant Replies',
    description: '9 out of 10 modern customers expect an instant reply on WhatsApp or phone when asking about appointments or prices.',
  },
  {
    value: '₹1,20,000+',
    label: 'Lost Value Per Customer',
    description: 'Every missed inquiry and forgotten follow-up represents lost initial service revenue plus recurring annual client value.',
  },
  {
    value: '45%',
    label: 'Fewer No-Shows',
    description: 'Automated friendly WhatsApp reminders ensure customers arrive on time and drastically cut empty calendar slots.',
  },
  {
    value: '24/7',
    label: 'Work Without Stopping',
    description: 'Your business continues capturing and booking new customers 365 days a year, even when your office is closed.',
  },
];

export const HOW_IT_WORKS_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    title: 'Customer Enquiry',
    subtitle: 'Multi-Channel Capture',
    description: 'A prospective customer reaches out via your website, WhatsApp Business, Google My Business, or phone line.',
    iconName: 'MessageSquare',
    detailBadge: 'Instant Routing',
    liveExample: {
      input: '"Hi! Do you have any openings for a service appointment this Thursday?"',
      systemAction: 'AYP detects intent, verifies service type, and checks real-time calendar availability.',
      output: 'Instant multi-channel acknowledgment sent in under 2 seconds.',
    },
  },
  {
    stepNumber: 2,
    title: 'AYP Automation System',
    subtitle: 'Smart Process Engine',
    description: 'AYP handles the conversation naturally, qualifies customer needs, answers common questions, and offers available time slots directly from your schedule.',
    iconName: 'Cpu',
    detailBadge: 'Syncs with Calendar / CRM',
    liveExample: {
      input: 'Verification of service, duration, and preferred time window.',
      systemAction: 'Applies business rules: checks calendar schedules, buffers appointment times, and reserves slot.',
      output: 'Matches customer preference: "Thursday at 11 AM confirmed."',
    },
  },
  {
    stepNumber: 3,
    title: 'Appointment & Follow-up',
    subtitle: 'Full Lifecycle Engagement',
    description: 'The appointment is seamlessly locked into your calendar. Pre-appointment intake forms, SMS reminders, and post-visit review requests execute automatically.',
    iconName: 'CalendarCheck',
    detailBadge: 'Zero Front Desk Friction',
    liveExample: {
      input: 'Appointment saved in Google Calendar / CRM.',
      systemAction: 'Triggers automated calendar invite, SMS confirmation, and pre-intake link.',
      output: '3x higher review generation post-visit & 0 manual phone calls required.',
    },
  },
];

export const SOLUTIONS_DATA: SolutionCard[] = [
  {
    id: 's1',
    title: 'AI Front Desk',
    tagline: '24/7 Inbound Customer Acquisition & Scheduling',
    description: 'Captures incoming enquiries across web, messaging, and calls, answering questions instantly, following up with leads, and booking appointments straight into your calendar.',
    features: [
      'Instant 24/7 inquiry response & lead qualification',
      'Automated callback follow-ups for undecided leads',
      'Direct Calendar & CRM scheduling',
      'Service FAQ & pricing handling',
    ],
    icon: 'PhoneCall',
    metrics: '3.8x higher inquiry-to-appointment conversion',
    sampleWorkflow: {
      trigger: 'After-hours WhatsApp enquiry at 9:15 PM',
      action: 'AYP qualifies service request & presents open calendar slots',
      result: 'Appointment booked with intake details sent automatically',
    },
  },
  {
    id: 's2',
    title: 'Customer Engagement Manager',
    tagline: 'Automated Recalls, Reminders & Review Generation',
    description: 'Maintains long-term customer relationships with automated appointment reminders, routine service recalls, post-service care instructions, and Google review requests.',
    features: [
      'Automated recall sequences for past due clients',
      'Multi-channel appointment reminders (SMS/WhatsApp)',
      'Post-service care instructions & follow-ups',
      'Automated Google Review requests to happy clients',
    ],
    icon: 'HeartPulse',
    metrics: '+42% higher annual customer retention rate',
    sampleWorkflow: {
      trigger: 'Customer due for routine follow-up or review',
      action: 'Automated friendly WhatsApp recall sent with 1-click booking link',
      result: 'Customer re-books in 45 seconds without staff outreach',
    },
  },
];

export const LIVE_DEMO_ACTIVITIES: LiveActivityItem[] = [
  {
    id: 'act-1',
    time: '2 mins ago',
    customerName: 'Marcus Vance',
    phoneOrEmail: '+1 (555) 234-8901',
    channel: 'WhatsApp',
    type: 'Appointment Booked',
    status: 'Completed',
    details: 'Dental Cleaning with Dr. Sarah Smith — Confirmed for Tomorrow @ 11:00 AM',
    clinicType: 'Dental Clinic',
  },
  {
    id: 'act-2',
    time: '5 mins ago',
    customerName: 'Elena Rostova',
    phoneOrEmail: '+1 (555) 876-1234',
    channel: 'Web Chat',
    type: 'Incoming Enquiry',
    status: 'In Progress',
    details: 'Asking about teeth whitening pricing & insurance coverage options',
    clinicType: 'Dental Clinic',
  },
  {
    id: 'act-3',
    time: '12 mins ago',
    customerName: 'David Sterling',
    phoneOrEmail: '+1 (555) 432-9012',
    channel: 'SMS',
    type: 'Follow-up Sent',
    status: 'Completed',
    details: 'Automated 6-month hygiene recall sent with 1-click scheduling link',
    clinicType: 'Dental Clinic',
  },
  {
    id: 'act-4',
    time: '18 mins ago',
    customerName: 'Sarah Jenkins',
    phoneOrEmail: '+1 (555) 321-7654',
    channel: 'WhatsApp',
    type: 'Review Request',
    status: 'Completed',
    details: 'Post-appointment review request sent (⭐ 5-star Google review submitted)',
    clinicType: 'Medical Spa',
  },
  {
    id: 'act-5',
    time: '25 mins ago',
    customerName: 'Robert Chen',
    phoneOrEmail: '+1 (555) 901-2345',
    channel: 'Phone Call',
    type: 'Appointment Booked',
    status: 'Completed',
    details: 'Root Canal Consultation — Confirmed for Thursday @ 3:30 PM',
    clinicType: 'Dental Clinic',
  },
  {
    id: 'act-6',
    time: '34 mins ago',
    customerName: 'Clara Oswald',
    phoneOrEmail: '+1 (555) 654-0987',
    channel: 'SMS',
    type: 'Follow-up Sent',
    status: 'Completed',
    details: 'Post-treatment whitening care instructions sent via SMS',
    clinicType: 'Professional Services',
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Faster Response Times',
    value: '< 5 Seconds',
    description: 'Instant multi-channel response ensures prospective patients never feel ignored or call a competitor.',
    icon: 'Zap',
  },
  {
    title: 'Elevated Customer Experience',
    value: '100% Frictionless',
    description: 'Delight patients with clear, accurate, and immediate booking options without tedious phone tag.',
    icon: 'Smile',
  },
  {
    title: 'Reduced Administrative Load',
    value: '-15 Hrs/Wk',
    description: 'Free your front desk staff from routine phone duty so they can focus on welcoming in-clinic visitors.',
    icon: 'Clock',
  },
  {
    title: 'Improved Operational Efficiency',
    value: '+38% Capacity',
    description: 'Keep your schedules full, eliminate empty calendar gaps, and collect pre-intake details automatically.',
    icon: 'TrendingUp',
  },
];

export const INTEGRATION_PARTNERS = [
  { name: 'Dentrix', category: 'Dental EHR' },
  { name: 'Open Dental', category: 'Dental EHR' },
  { name: 'Carestack', category: 'Practice Mgmt' },
  { name: 'Google Calendar', category: 'Scheduling' },
  { name: 'WhatsApp Business API', category: 'Messaging' },
  { name: 'HubSpot', category: 'CRM Integration' },
  { name: 'Zapier', category: 'Custom Workflows' },
  { name: 'Twilio', category: 'Telecom Engine' },
];
