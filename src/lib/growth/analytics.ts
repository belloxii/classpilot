export type ObjectiveAnalyticsInput = {
  pageViews: number;
  ctaClicks: number;
  whatsappClicks: number;
  leads: number;
  qualifiedLeads: number;
  contactedLeads: number;
  whatsappOptIns: number;
  registeredLeads: number;
  activeNurture: number;
};

export type ObjectiveMetric = {
  key: string;
  label: string;
  value: number | null;
  description: string;
};

export function getObjectiveMetrics(objective: string, data: ObjectiveAnalyticsInput): ObjectiveMetric[] {
  switch (objective) {
    case "GROW_WHATSAPP_COMMUNITY":
      return [
        { key: "inviteClicks", label: "WhatsApp invite clicks", value: data.whatsappClicks, description: "First-party clicks on the project's WhatsApp invite CTA." },
        { key: "leads", label: "Leads captured", value: data.leads, description: "CRM leads attached to this Growth Project." },
        { key: "optIns", label: "WhatsApp marketing opt-ins", value: data.whatsappOptIns, description: "Leads with an explicit WhatsApp marketing consent record." },
        { key: "verifiedJoins", label: "Verified group joins", value: null, description: "Not available: group membership is not connected or verified." },
      ];
    case "SELL_PRODUCT_SERVICE":
      return [
        { key: "leads", label: "Leads captured", value: data.leads, description: "CRM leads attached to this Growth Project." },
        { key: "qualified", label: "Qualified leads", value: data.qualifiedLeads, description: "Leads marked QUALIFIED in the CRM." },
        { key: "purchases", label: "Verified purchases", value: null, description: "Not attributed yet: project-to-checkout/payment references are not connected." },
        { key: "revenue", label: "Attributed revenue", value: null, description: "Not available until verified payment records can be tied to this project." },
      ];
    case "CREATE_AWARENESS":
      return [
        { key: "pageViews", label: "Public page views", value: data.pageViews, description: "Recorded first-party page-view events; not unique reach." },
        { key: "ctaClicks", label: "Primary CTA clicks", value: data.ctaClicks, description: "Recorded clicks on the project's primary conversion CTA." },
        { key: "socialReach", label: "Social reach / impressions", value: null, description: "Not available: LinkedIn and X analytics ingestion is not connected." },
      ];
    case "GENERATE_LEADS":
      return [
        { key: "leads", label: "Leads captured", value: data.leads, description: "CRM leads attached to this Growth Project." },
        { key: "qualified", label: "Qualified leads", value: data.qualifiedLeads, description: "Leads marked QUALIFIED in the CRM." },
        { key: "contacted", label: "Leads contacted", value: data.contactedLeads, description: "Leads marked CONTACTED in the CRM." },
      ];
    case "HOST_TRAINING":
      return [
        { key: "leads", label: "Leads captured", value: data.leads, description: "CRM leads attached to this Growth Project." },
        { key: "registeredLeads", label: "CRM marked registered", value: data.registeredLeads, description: "Leads marked REGISTERED; not a canonical event registration count." },
        { key: "eventRegistrations", label: "Verified event registrations", value: null, description: "Not attributed yet: this project is not linked to a canonical event." },
        { key: "attendance", label: "Attendance / completion", value: null, description: "Not attributed yet: attendance and learning records are not linked to this project." },
      ];
    case "BUILD_COMMUNITY":
      return [
        { key: "leads", label: "Community prospects", value: data.leads, description: "CRM leads attached to this Growth Project." },
        { key: "optIns", label: "WhatsApp marketing opt-ins", value: data.whatsappOptIns, description: "Leads with explicit WhatsApp marketing consent." },
        { key: "nurture", label: "Active nurture enrollments", value: data.activeNurture, description: "Active nurture sequence enrollments for project leads." },
        { key: "members", label: "Verified active members", value: null, description: "Not available: membership activity and retention are not integrated." },
      ];
    default:
      return [
        { key: "pageViews", label: "Public page views", value: data.pageViews, description: "Recorded first-party page-view events." },
        { key: "leads", label: "Leads captured", value: data.leads, description: "CRM leads attached to this Growth Project." },
      ];
  }
}
