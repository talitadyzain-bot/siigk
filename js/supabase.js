const SUPABASE_URL = "https://atgmvycigrwiptquorls.supabase.co";

const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF0Z212eWNpZ3J3aXB0cXVvcmxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMzcwMjIsImV4cCI6MjA5OTgxMzAyMn0.jznn0P9ObQxoWN_kjVk7E6At9MFDFHVhghh74DxQo-Q";

const db = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("✅ Supabase Connected");