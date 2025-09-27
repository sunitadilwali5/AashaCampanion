import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          first_name: string
          last_name: string
          date_of_birth: string
          gender: string
          location: string
          marital_status: string
          preferred_name: string
          language: string
          reading_time: string
          calling_time: string
          call_slot: string
          custom_from: string
          custom_to: string
          interests: string[]
          care_goals: string[]
          topics_tone: 'Warm' | 'Formal' | 'Playful'
          audience: 'self' | 'lovedOne'
          phone_country_code: string
          phone_number: string
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          first_name: string
          last_name: string
          date_of_birth: string
          gender: string
          location: string
          marital_status: string
          preferred_name: string
          language: string
          reading_time: string
          calling_time: string
          call_slot: string
          custom_from: string
          custom_to: string
          interests: string[]
          care_goals: string[]
          topics_tone: 'Warm' | 'Formal' | 'Playful'
          audience: 'self' | 'lovedOne'
          phone_country_code: string
          phone_number: string
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          first_name?: string
          last_name?: string
          date_of_birth?: string
          gender?: string
          location?: string
          marital_status?: string
          preferred_name?: string
          language?: string
          reading_time?: string
          calling_time?: string
          call_slot?: string
          custom_from?: string
          custom_to?: string
          interests?: string[]
          care_goals?: string[]
          topics_tone?: 'Warm' | 'Formal' | 'Playful'
          audience?: 'self' | 'lovedOne'
          phone_country_code?: string
          phone_number?: string
        }
      }
      medications: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          profile_id: string
          name: string
          quantity: number
          morning: boolean
          afternoon: boolean
          evening: boolean
          night: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id: string
          name: string
          quantity: number
          morning: boolean
          afternoon: boolean
          evening: boolean
          night: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id?: string
          name?: string
          quantity?: number
          morning?: boolean
          afternoon?: boolean
          evening?: boolean
          night?: boolean
        }
      }
      emergency_contacts: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          profile_id: string
          name: string
          relationship: string
          phone: string
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id: string
          name: string
          relationship: string
          phone: string
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id?: string
          name?: string
          relationship?: string
          phone?: string
        }
      }
      family_members: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          profile_id: string
          name: string
          relationship: string
          phone?: string
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id: string
          name: string
          relationship: string
          phone?: string
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id?: string
          name?: string
          relationship?: string
          phone?: string
        }
      }
      conversations: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          profile_id: string
          message: string
          response: string
          timestamp: string
          type: 'voice' | 'text'
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id: string
          message: string
          response: string
          timestamp: string
          type: 'voice' | 'text'
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id?: string
          message?: string
          response?: string
          timestamp?: string
          type?: 'voice' | 'text'
        }
      }
      notifications: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          profile_id: string
          missed_dose: boolean
          no_chat: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id: string
          missed_dose: boolean
          no_chat: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          profile_id?: string
          missed_dose?: boolean
          no_chat?: boolean
        }
      }
    }
  }
}
