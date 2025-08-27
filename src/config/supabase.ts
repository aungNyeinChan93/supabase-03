import { createClient } from '@supabase/supabase-js'

const supabase_url = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const supabase_apikey = process.env.NEXT_PUBLIC_SUPABASE_APIKEY as string
const supabase = createClient(supabase_url, supabase_apikey)

export default supabase;