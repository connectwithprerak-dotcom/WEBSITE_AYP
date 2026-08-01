export interface ChatMessage {
  id: string;
  sender: 'customer' | 'assistant';
  text: string;
  timestamp: string;
  status?: 'sent' | 'read' | 'delivered';
}

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  stat: string;
  traditionalFlow: string[];
  aypFlow: string[];
}

export interface SolutionCard {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
  metrics: string;
  sampleWorkflow: {
    trigger: string;
    action: string;
    result: string;
  };
}

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  detailBadge: string;
  liveExample: {
    input: string;
    systemAction: string;
    output: string;
  };
}

export interface LiveActivityItem {
  id: string;
  time: string;
  customerName: string;
  phoneOrEmail: string;
  channel: 'WhatsApp' | 'Web Chat' | 'SMS' | 'Phone Call';
  type: 'Incoming Enquiry' | 'Conversation' | 'Appointment Booked' | 'Follow-up Sent' | 'Review Request';
  status: 'Completed' | 'In Progress' | 'Scheduled';
  details: string;
  clinicType: 'Dental Clinic' | 'Medical Spa' | 'Professional Services';
}
