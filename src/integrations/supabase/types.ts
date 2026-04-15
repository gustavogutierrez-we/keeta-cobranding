export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      competitor_creatives: {
        Row: {
          analysis_text: string
          category: string
          created_at: string
          id: string
          player_name: string
          sort_order: number
          updated_at: string
          video_url: string | null
          week_end: string
          week_start: string
        }
        Insert: {
          analysis_text?: string
          category?: string
          created_at?: string
          id?: string
          player_name: string
          sort_order?: number
          updated_at?: string
          video_url?: string | null
          week_end: string
          week_start: string
        }
        Update: {
          analysis_text?: string
          category?: string
          created_at?: string
          id?: string
          player_name?: string
          sort_order?: number
          updated_at?: string
          video_url?: string | null
          week_end?: string
          week_start?: string
        }
        Relationships: []
      }
      fct_ads: {
        Row: {
          campaign_name: string | null
          clicks: number | null
          created_at: string | null
          date: string | null
          engagements: number | null
          format: string | null
          id: number
          impressions: number | null
          source: string | null
          spend: number | null
          views: number | null
          views_100pct: number | null
          views_completed: number | null
          watch_100_views: number | null
          we_campaign_name: string | null
          week_of_year: number | null
        }
        Insert: {
          campaign_name?: string | null
          clicks?: number | null
          created_at?: string | null
          date?: string | null
          engagements?: number | null
          format?: string | null
          id?: never
          impressions?: number | null
          source?: string | null
          spend?: number | null
          views?: number | null
          views_100pct?: number | null
          views_completed?: number | null
          watch_100_views?: number | null
          we_campaign_name?: string | null
          week_of_year?: number | null
        }
        Update: {
          campaign_name?: string | null
          clicks?: number | null
          created_at?: string | null
          date?: string | null
          engagements?: number | null
          format?: string | null
          id?: never
          impressions?: number | null
          source?: string | null
          spend?: number | null
          views?: number | null
          views_100pct?: number | null
          views_completed?: number | null
          watch_100_views?: number | null
          we_campaign_name?: string | null
          week_of_year?: number | null
        }
        Relationships: []
      }
      fct_co_branding_ads: {
        Row: {
          ad_name: string | null
          brand: string | null
          campaign_name: string | null
          clicks: number | null
          created_at: string | null
          date: string | null
          id: number
          impressions: number | null
          platform: string | null
          spend: number | null
          updated_at: string | null
          views_100pct: number | null
          views_3s: number | null
          week_of_year: number | null
        }
        Insert: {
          ad_name?: string | null
          brand?: string | null
          campaign_name?: string | null
          clicks?: number | null
          created_at?: string | null
          date?: string | null
          id?: never
          impressions?: number | null
          platform?: string | null
          spend?: number | null
          updated_at?: string | null
          views_100pct?: number | null
          views_3s?: number | null
          week_of_year?: number | null
        }
        Update: {
          ad_name?: string | null
          brand?: string | null
          campaign_name?: string | null
          clicks?: number | null
          created_at?: string | null
          date?: string | null
          id?: never
          impressions?: number | null
          platform?: string | null
          spend?: number | null
          updated_at?: string | null
          views_100pct?: number | null
          views_3s?: number | null
          week_of_year?: number | null
        }
        Relationships: []
      }
      fct_co_branding_media_plan2026: {
        Row: {
          alcance: number | null
          brand: string | null
          canal: string | null
          cliques: number | null
          cob: number | null
          cpc_cpd: number | null
          cpm: number | null
          cpv: number | null
          created_at: string | null
          ctr_pct: number | null
          data_fim: string | null
          data_inicio: string | null
          engajamento: number | null
          formato: string | null
          freq: number | null
          id: number
          impressoes: number | null
          marco: number | null
          objetivo: string | null
          plataforma: string | null
          posicionamento: string | null
          praca: string | null
          segmentacao: string | null
          share_pct: number | null
          taxa_eng_pct: number | null
          tipo_de_compra: string | null
          universo: number | null
          updated_at: string | null
          valor_liquido: number | null
          views_100pct: number | null
          views_3s: number | null
          vtr: number | null
          vtr_100pct: number | null
        }
        Insert: {
          alcance?: number | null
          brand?: string | null
          canal?: string | null
          cliques?: number | null
          cob?: number | null
          cpc_cpd?: number | null
          cpm?: number | null
          cpv?: number | null
          created_at?: string | null
          ctr_pct?: number | null
          data_fim?: string | null
          data_inicio?: string | null
          engajamento?: number | null
          formato?: string | null
          freq?: number | null
          id?: never
          impressoes?: number | null
          marco?: number | null
          objetivo?: string | null
          plataforma?: string | null
          posicionamento?: string | null
          praca?: string | null
          segmentacao?: string | null
          share_pct?: number | null
          taxa_eng_pct?: number | null
          tipo_de_compra?: string | null
          universo?: number | null
          updated_at?: string | null
          valor_liquido?: number | null
          views_100pct?: number | null
          views_3s?: number | null
          vtr?: number | null
          vtr_100pct?: number | null
        }
        Update: {
          alcance?: number | null
          brand?: string | null
          canal?: string | null
          cliques?: number | null
          cob?: number | null
          cpc_cpd?: number | null
          cpm?: number | null
          cpv?: number | null
          created_at?: string | null
          ctr_pct?: number | null
          data_fim?: string | null
          data_inicio?: string | null
          engajamento?: number | null
          formato?: string | null
          freq?: number | null
          id?: never
          impressoes?: number | null
          marco?: number | null
          objetivo?: string | null
          plataforma?: string | null
          posicionamento?: string | null
          praca?: string | null
          segmentacao?: string | null
          share_pct?: number | null
          taxa_eng_pct?: number | null
          tipo_de_compra?: string | null
          universo?: number | null
          updated_at?: string | null
          valor_liquido?: number | null
          views_100pct?: number | null
          views_3s?: number | null
          vtr?: number | null
          vtr_100pct?: number | null
        }
        Relationships: []
      }
      fct_media_plan2026: {
        Row: {
          campaign_name: string | null
          channel: string
          cpm: number
          created_at: string | null
          data: string
          id: number
          impressoes: number
          investimento: number
          month: number
          week_label: string
          week_of_year: number
        }
        Insert: {
          campaign_name?: string | null
          channel: string
          cpm?: number
          created_at?: string | null
          data: string
          id?: number
          impressoes?: number
          investimento?: number
          month: number
          week_label: string
          week_of_year: number
        }
        Update: {
          campaign_name?: string | null
          channel?: string
          cpm?: number
          created_at?: string | null
          data?: string
          id?: number
          impressoes?: number
          investimento?: number
          month?: number
          week_label?: string
          week_of_year?: number
        }
        Relationships: []
      }
      fct_media_plan2026_backup: {
        Row: {
          channel: string | null
          cliques: number | null
          cpm: number | null
          created_at: string | null
          ctr: number | null
          data: string | null
          engajamento: number | null
          id: number | null
          impressoes: number | null
          investimento: number | null
          share_investimento: number | null
          views: number | null
          views_100pct: number | null
        }
        Insert: {
          channel?: string | null
          cliques?: number | null
          cpm?: number | null
          created_at?: string | null
          ctr?: number | null
          data?: string | null
          engajamento?: number | null
          id?: number | null
          impressoes?: number | null
          investimento?: number | null
          share_investimento?: number | null
          views?: number | null
          views_100pct?: number | null
        }
        Update: {
          channel?: string | null
          cliques?: number | null
          cpm?: number | null
          created_at?: string | null
          ctr?: number | null
          data?: string | null
          engajamento?: number | null
          id?: number | null
          impressoes?: number | null
          investimento?: number | null
          share_investimento?: number | null
          views?: number | null
          views_100pct?: number | null
        }
        Relationships: []
      }
      fct_tv_merchan: {
        Row: {
          advertiser: string | null
          brand: string | null
          broadcaster: string | null
          created_at: string | null
          date: string | null
          day: number | null
          day_of_the_week: string | null
          day_part: string | null
          duration: number | null
          genre: string | null
          grp: number | null
          id: number
          insertions: number | null
          investment: number | null
          market: string | null
          master_brand: string | null
          month: number | null
          program: string | null
          version: string | null
          week: number | null
          year: number | null
        }
        Insert: {
          advertiser?: string | null
          brand?: string | null
          broadcaster?: string | null
          created_at?: string | null
          date?: string | null
          day?: number | null
          day_of_the_week?: string | null
          day_part?: string | null
          duration?: number | null
          genre?: string | null
          grp?: number | null
          id?: never
          insertions?: number | null
          investment?: number | null
          market?: string | null
          master_brand?: string | null
          month?: number | null
          program?: string | null
          version?: string | null
          week?: number | null
          year?: number | null
        }
        Update: {
          advertiser?: string | null
          brand?: string | null
          broadcaster?: string | null
          created_at?: string | null
          date?: string | null
          day?: number | null
          day_of_the_week?: string | null
          day_part?: string | null
          duration?: number | null
          genre?: string | null
          grp?: number | null
          id?: never
          insertions?: number | null
          investment?: number | null
          market?: string | null
          master_brand?: string | null
          month?: number | null
          program?: string | null
          version?: string | null
          week?: number | null
          year?: number | null
        }
        Relationships: []
      }
      fct_tv_open: {
        Row: {
          advertiser: string | null
          brand: string | null
          broadcaster: string | null
          created_at: string | null
          date: string | null
          day: number | null
          day_of_the_week: string | null
          day_part: string | null
          duration: number | null
          genre: string | null
          grp: number | null
          id: number
          insertions: number | null
          investment: number | null
          market: string | null
          master_brand: string | null
          month: number | null
          program: string | null
          version: string | null
          week: number | null
          year: number | null
        }
        Insert: {
          advertiser?: string | null
          brand?: string | null
          broadcaster?: string | null
          created_at?: string | null
          date?: string | null
          day?: number | null
          day_of_the_week?: string | null
          day_part?: string | null
          duration?: number | null
          genre?: string | null
          grp?: number | null
          id?: never
          insertions?: number | null
          investment?: number | null
          market?: string | null
          master_brand?: string | null
          month?: number | null
          program?: string | null
          version?: string | null
          week?: number | null
          year?: number | null
        }
        Update: {
          advertiser?: string | null
          brand?: string | null
          broadcaster?: string | null
          created_at?: string | null
          date?: string | null
          day?: number | null
          day_of_the_week?: string | null
          day_part?: string | null
          duration?: number | null
          genre?: string | null
          grp?: number | null
          id?: never
          insertions?: number | null
          investment?: number | null
          market?: string | null
          master_brand?: string | null
          month?: number | null
          program?: string | null
          version?: string | null
          week?: number | null
          year?: number | null
        }
        Relationships: []
      }
      fct_tv_pay: {
        Row: {
          advertiser: string | null
          brand: string | null
          broadcaster: string | null
          created_at: string | null
          date: string | null
          day: number | null
          day_of_the_week: string | null
          day_part: string | null
          duration: number | null
          genre: string | null
          grp: number | null
          id: number
          insertions: number | null
          investment: number | null
          market: string | null
          master_brand: string | null
          month: number | null
          program: string | null
          version: string | null
          week: number | null
          year: number | null
        }
        Insert: {
          advertiser?: string | null
          brand?: string | null
          broadcaster?: string | null
          created_at?: string | null
          date?: string | null
          day?: number | null
          day_of_the_week?: string | null
          day_part?: string | null
          duration?: number | null
          genre?: string | null
          grp?: number | null
          id?: never
          insertions?: number | null
          investment?: number | null
          market?: string | null
          master_brand?: string | null
          month?: number | null
          program?: string | null
          version?: string | null
          week?: number | null
          year?: number | null
        }
        Update: {
          advertiser?: string | null
          brand?: string | null
          broadcaster?: string | null
          created_at?: string | null
          date?: string | null
          day?: number | null
          day_of_the_week?: string | null
          day_part?: string | null
          duration?: number | null
          genre?: string | null
          grp?: number | null
          id?: never
          insertions?: number | null
          investment?: number | null
          market?: string | null
          master_brand?: string | null
          month?: number | null
          program?: string | null
          version?: string | null
          week?: number | null
          year?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
