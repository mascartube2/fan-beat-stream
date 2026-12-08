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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      albums: {
        Row: {
          cover_path: string | null
          created_at: string
          description: string | null
          downloads_count: number
          id: string
          is_published: boolean
          preview_duration_seconds: number | null
          preview_path: string | null
          price_ar: number
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cover_path?: string | null
          created_at?: string
          description?: string | null
          downloads_count?: number
          id?: string
          is_published?: boolean
          preview_duration_seconds?: number | null
          preview_path?: string | null
          price_ar?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cover_path?: string | null
          created_at?: string
          description?: string | null
          downloads_count?: number
          id?: string
          is_published?: boolean
          preview_duration_seconds?: number | null
          preview_path?: string | null
          price_ar?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      artist_earnings: {
        Row: {
          amount_ar: number
          artist_id: string
          created_at: string
          id: string
          purchase_id: string
        }
        ComputedFields: never
        Insert: {
          amount_ar: number
          artist_id: string
          created_at?: string
          id?: string
          purchase_id: string
        }
        Update: {
          amount_ar?: number
          artist_id?: string
          created_at?: string
          id?: string
          purchase_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_earnings_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      artist_requests: {
        Row: {
          bio: string
          created_at: string
          id: string
          message: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["request_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bio: string
          created_at?: string
          id?: string
          message?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          bio?: string
          created_at?: string
          id?: string
          message?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      auto_clip_rotation: {
        Row: {
          id: number
          last_published_at: string | null
          last_track_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          last_published_at?: string | null
          last_track_id?: string | null
        }
        Update: {
          id?: number
          last_published_at?: string | null
          last_track_id?: string | null
        }
        Relationships: []
      }
      call_signals: {
        Row: {
          call_id: string
          created_at: string
          from_user: string
          id: string
          payload: Json | null
          to_user: string
          type: string
        }
        ComputedFields: never
        Insert: {
          call_id: string
          created_at?: string
          from_user: string
          id?: string
          payload?: Json | null
          to_user: string
          type: string
        }
        Update: {
          call_id?: string
          created_at?: string
          from_user?: string
          id?: string
          payload?: Json | null
          to_user?: string
          type?: string
        }
        Relationships: []
      }
      challenge_entries: {
        Row: {
          caption: string | null
          challenge_id: string
          created_at: string
          id: string
          post_id: string | null
          track_id: string | null
          user_id: string
          votes_count: number
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          challenge_id: string
          created_at?: string
          id?: string
          post_id?: string | null
          track_id?: string | null
          user_id: string
          votes_count?: number
        }
        Update: {
          caption?: string | null
          challenge_id?: string
          created_at?: string
          id?: string
          post_id?: string | null
          track_id?: string | null
          user_id?: string
          votes_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "challenge_entries_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_entries_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_entries_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_votes: {
        Row: {
          created_at: string
          entry_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entry_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entry_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_votes_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "challenge_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      challenges: {
        Row: {
          cover_path: string | null
          created_at: string
          created_by: string
          description: string | null
          ends_at: string
          hashtag: string | null
          id: string
          is_active: boolean
          prize_description: string | null
          starts_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_path?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          ends_at: string
          hashtag?: string | null
          id?: string
          is_active?: boolean
          prize_description?: string | null
          starts_at?: string
          title: string
          updated_at?: string
        }
        Update: {
          cover_path?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          ends_at?: string
          hashtag?: string | null
          id?: string
          is_active?: boolean
          prize_description?: string | null
          starts_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      daily_visits: {
        Row: {
          count: number
          created_at: string
          day: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          created_at?: string
          day?: string
        }
        Update: {
          count?: number
          created_at?: string
          day?: string
        }
        Relationships: []
      }
      deposits: {
        Row: {
          amount_ar: number
          created_at: string
          id: string
          maca_amount: number
          operator: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          transaction_ref: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_ar: number
          created_at?: string
          id?: string
          maca_amount: number
          operator?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          transaction_ref: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_ar?: number
          created_at?: string
          id?: string
          maca_amount?: number
          operator?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          transaction_ref?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      media_view_events: {
        Row: {
          id: string
          media_id: string
          media_type: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          media_id: string
          media_type: string
          viewed_at?: string
        }
        Update: {
          id?: string
          media_id?: string
          media_type?: string
          viewed_at?: string
        }
        Relationships: []
      }
      message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          media_type: string | null
          media_url: string | null
          read_at: string | null
          recipient_id: string
          reply_to: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          read_at?: string | null
          recipient_id: string
          reply_to?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          read_at?: string | null
          recipient_id?: string
          reply_to?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_reply_to_fkey"
            columns: ["reply_to"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      post_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reposts: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reposts_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          comments_count: number
          content: string | null
          created_at: string
          id: string
          likes_count: number
          media_path: string | null
          media_type: string | null
          reposted_from: string | null
          reposts_count: number
          user_id: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          comments_count?: number
          content?: string | null
          created_at?: string
          id?: string
          likes_count?: number
          media_path?: string | null
          media_type?: string | null
          reposted_from?: string | null
          reposts_count?: number
          user_id: string
          views_count?: number
        }
        Update: {
          comments_count?: number
          content?: string | null
          created_at?: string
          id?: string
          likes_count?: number
          media_path?: string | null
          media_type?: string | null
          reposted_from?: string | null
          reposts_count?: number
          user_id?: string
          views_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "posts_reposted_from_fkey"
            columns: ["reposted_from"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          country: string | null
          created_at: string
          display_name: string | null
          id: string
          is_certified: boolean
          mascar_coins: number
          slug: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_certified?: boolean
          mascar_coins?: number
          slug?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_certified?: boolean
          mascar_coins?: number
          slug?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      purchases: {
        Row: {
          album_id: string | null
          amount_ar: number
          artist_id: string
          artist_share_ar: number
          buyer_id: string
          created_at: string
          id: string
          item_type: string
          payer_number: string | null
          payment_method: string
          payment_reference: string | null
          platform_share_ar: number
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          track_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          album_id?: string | null
          amount_ar: number
          artist_id: string
          artist_share_ar: number
          buyer_id: string
          created_at?: string
          id?: string
          item_type: string
          payer_number?: string | null
          payment_method: string
          payment_reference?: string | null
          platform_share_ar: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          track_id?: string | null
          updated_at?: string
        }
        Update: {
          album_id?: string | null
          amount_ar?: number
          artist_id?: string
          artist_share_ar?: number
          buyer_id?: string
          created_at?: string
          id?: string
          item_type?: string
          payer_number?: string | null
          payment_method?: string
          payment_reference?: string | null
          platform_share_ar?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          track_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchases_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "albums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchases_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      short_likes: {
        Row: {
          created_at: string
          id: string
          short_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          short_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          short_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "short_likes_short_id_fkey"
            columns: ["short_id"]
            isOneToOne: false
            referencedRelation: "shorts"
            referencedColumns: ["id"]
          },
        ]
      }
      shorts: {
        Row: {
          caption: string | null
          created_at: string
          id: string
          likes_count: number
          thumbnail_path: string | null
          updated_at: string
          user_id: string
          video_path: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          id?: string
          likes_count?: number
          thumbnail_path?: string | null
          updated_at?: string
          user_id: string
          video_path: string
          views_count?: number
        }
        Update: {
          caption?: string | null
          created_at?: string
          id?: string
          likes_count?: number
          thumbnail_path?: string | null
          updated_at?: string
          user_id?: string
          video_path?: string
          views_count?: number
        }
        Relationships: []
      }
      stories: {
        Row: {
          caption: string | null
          created_at: string
          expires_at: string
          id: string
          media_path: string
          media_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          media_path: string
          media_type?: string
          user_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          media_path?: string
          media_type?: string
          user_id?: string
        }
        Relationships: []
      }
      tips: {
        Row: {
          created_at: string
          from_user: string
          id: string
          maca_amount: number
          short_id: string | null
          to_user: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_user: string
          id?: string
          maca_amount: number
          short_id?: string | null
          to_user: string
        }
        Update: {
          created_at?: string
          from_user?: string
          id?: string
          maca_amount?: number
          short_id?: string | null
          to_user?: string
        }
        Relationships: [
          {
            foreignKeyName: "tips_short_id_fkey"
            columns: ["short_id"]
            isOneToOne: false
            referencedRelation: "shorts"
            referencedColumns: ["id"]
          },
        ]
      }
      track_daily_plays: {
        Row: {
          count: number
          day: string
          track_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          day: string
          track_id: string
          updated_at?: string
        }
        Update: {
          count?: number
          day?: string
          track_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "track_daily_plays_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      track_play_events: {
        Row: {
          created_at: string
          daily_after: number | null
          id: string
          message: string | null
          plays_after: number | null
          reason: string
          status: string
          track_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_after?: number | null
          id?: string
          message?: string | null
          plays_after?: number | null
          reason: string
          status?: string
          track_id: string
        }
        Update: {
          created_at?: string
          daily_after?: number | null
          id?: string
          message?: string | null
          plays_after?: number | null
          reason?: string
          status?: string
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "track_play_events_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      tracks: {
        Row: {
          album_id: string | null
          audio_path: string
          cover_path: string | null
          created_at: string
          duration_seconds: number | null
          genre: string | null
          id: string
          is_for_sale: boolean
          is_published: boolean
          plays: number
          preview_duration_seconds: number | null
          preview_path: string | null
          price_ar: number
          slug: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          album_id?: string | null
          audio_path: string
          cover_path?: string | null
          created_at?: string
          duration_seconds?: number | null
          genre?: string | null
          id?: string
          is_for_sale?: boolean
          is_published?: boolean
          plays?: number
          preview_duration_seconds?: number | null
          preview_path?: string | null
          price_ar?: number
          slug?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          album_id?: string | null
          audio_path?: string
          cover_path?: string | null
          created_at?: string
          duration_seconds?: number | null
          genre?: string | null
          id?: string
          is_for_sale?: boolean
          is_published?: boolean
          plays?: number
          preview_duration_seconds?: number | null
          preview_path?: string | null
          price_ar?: number
          slug?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracks_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "albums"
            referencedColumns: ["id"]
          },
        ]
      }
      user_presence: {
        Row: {
          last_seen_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_seen_at?: string
          user_id: string
        }
        Update: {
          last_seen_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      withdrawals: {
        Row: {
          amount_ar: number
          created_at: string
          id: string
          maca_amount: number
          mvola_number: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_ar: number
          created_at?: string
          id?: string
          maca_amount: number
          mvola_number: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_ar?: number
          created_at?: string
          id?: string
          maca_amount?: number
          mvola_number?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          country: string | null
          created_at: string | null
          display_name: string | null
          is_certified: boolean | null
          slug: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string | null
          display_name?: string | null
          is_certified?: boolean | null
          slug?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string | null
          display_name?: string | null
          is_certified?: boolean | null
          slug?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      approve_deposit: { Args: { _deposit_id: string }; Returns: Json }
      approve_purchase: { Args: { _purchase_id: string }; Returns: Json }
      approve_withdrawal: { Args: { _withdrawal_id: string }; Returns: Json }
      get_today_visits: { Args: Record<PropertyKey, never>; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_album_download: { Args: { _album_id: string }; Returns: number }
      increment_daily_visit: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      increment_short_view: { Args: { _short_id: string }; Returns: undefined }
      increment_track_play:
        | { Args: { _track_id: string }; Returns: undefined }
        | { Args: { _reason?: string; _track_id: string }; Returns: Json }
      log_media_view: {
        Args: { _media_id: string; _media_type: string }
        Returns: undefined
      }
      publish_challenge_post: {
        Args: { _challenge_id: string }
        Returns: undefined
      }
      publish_daily_visits_recap: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      publish_monthly_leaderboard: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      publish_next_auto_clip: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reject_purchase: { Args: { _purchase_id: string }; Returns: Json }
      reject_withdrawal: { Args: { _withdrawal_id: string }; Returns: Json }
      request_purchase: {
        Args: {
          _item_id: string
          _item_type: string
          _payer_number: string
          _payment_method: string
          _payment_reference: string
        }
        Returns: Json
      }
      request_withdrawal: {
        Args: { _amount: number; _mvola: string }
        Returns: Json
      }
      set_certified: {
        Args: { _user_id: string; _value: boolean }
        Returns: Json
      }
      slugify: { Args: { v: string }; Returns: string }
      transfer_maca: {
        Args: { _amount: number; _short_id?: string; _to_user: string }
        Returns: Json
      }
      unaccent_fallback: { Args: { v: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "artist" | "user"
      request_status: "pending" | "approved" | "rejected"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "artist", "user"],
      request_status: ["pending", "approved", "rejected"],
    },
  },
} as const
