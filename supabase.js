import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hsttahtzhpkiptnjzmuv.supabase.co'
const supabaseKey = 'sb_publishable_RuU9v7S9e9-HP-ttc3BlVQ_paliAAhf'

export const supabase = createClient(supabaseUrl, supabaseKey)