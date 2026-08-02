// Suman Saree Wale - Dashboard, Analytics & n8n Config

export const DASHBOARD_STATS = {
  totalCalls: 3420,
  totalMessages: 14200,
  avgCallDuration: '02:45 min',
  aiAccuracy: '99.7%',
  sentimentPositive: '96%',
  n8nTriggers: 3380
};

export const DEFAULT_CONFIG = {
  agentName: 'Priya - Senior Saree Specialist AI (Suman Saree Wale)',
  systemPrompt: 'You are Priya, the chief AI Sales Specialist at Suman Saree Wale, Bada Bazar, Dibai, Bulandshahr - 202393. You assist customers in choosing sarees, suits, pants, shirts, and lehengas, give store address info, and book orders using n8n workflows.',
  voiceModel: 'en-US-Neural2-F (Natural Female)',
  speechRate: 1.0,
  speechPitch: 1.0,
  webhookUrl: 'https://primary-production-n8n.up.railway.app/webhook/suman-saree-dibai-call',
  autoCallOnLead: true,
  whatsappNumber: '+91 98765 43210',
  whatsappStatus: 'Active (Suman Saree Wale Meta Cloud API)'
};

export class DashboardManager {
  constructor() {
    this.config = { ...DEFAULT_CONFIG };
  }

  updateConfig(key, value) {
    this.config[key] = value;
  }

  getConfig() {
    return this.config;
  }

  getAnalyticsReport() {
    return {
      stats: DASHBOARD_STATS,
      recentActivity: [
        { type: 'Call', text: 'Banarasi Silk Saree inquiry from Bulandshahr customer resolved by Priya AI (3m 20s)', time: '3 mins ago' },
        { type: 'Message', text: 'WhatsApp template "Suman Saree Festive Catalog" sent to Dibai customer', time: '10 mins ago' },
        { type: 'n8n Workflow', text: 'n8n Workflow #SumanSaree-101 executed: Order payload dispatched', time: '15 mins ago' },
        { type: 'Store Visit', text: 'Customer booked video call saree viewing for 4:00 PM today', time: '25 mins ago' }
      ]
    };
  }
}

export const dashboardManager = new DashboardManager();
