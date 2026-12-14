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
          home_country: string;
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
          home_country: string;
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
          home_country?: string;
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
    Functions: {
      consume_quote_rate_limit: {
        Args: {
          p_ip_hash: string;
          p_limit: number;
          p_window_seconds: number;
        };
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
