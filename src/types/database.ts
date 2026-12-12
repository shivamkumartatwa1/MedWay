export type LeadStatus =
  | "new_lead"
  | "quotes_sent"
  | "visa_applied"
  | "arrived"
  | "completed";

export type Database = {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          treatment: string;
          home_country: "US" | "UK";
          patient_age: number;
          preferred_timeline: string;
          email: string;
          whatsapp: string;
          timezone: string;
          consent_at: string;
          report_path: string | null;
          status: LeadStatus;
        };
        Insert: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          treatment: string;
          home_country: "US" | "UK";
          patient_age: number;
          preferred_timeline: string;
          email: string;
          whatsapp: string;
          timezone: string;
          consent_at: string;
          report_path?: string | null;
          status?: LeadStatus;
        };
        Update: {
          id?: string;
          updated_at?: string;
          treatment?: string;
          home_country?: "US" | "UK";
          patient_age?: number;
          preferred_timeline?: string;
          email?: string;
          whatsapp?: string;
          timezone?: string;
          consent_at?: string;
          report_path?: string | null;
          status?: LeadStatus;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
