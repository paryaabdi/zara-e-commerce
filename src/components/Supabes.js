import {createClient} from '@supabase/supabase-js'

const supabase = createClient(
    'https://wizhijauafqpoxyxbvlm.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndpemhpamF1YWZxcG94eXhidmxtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNDc4NDMsImV4cCI6MjA4MDgyMzg0M30.xC_Kkz5NY7SkU9NB3VyY53aB6lW1ZBcgUhTwaP23NrE'
)

export {supabase}