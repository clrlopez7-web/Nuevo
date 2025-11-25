// supebaseClient.js
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// ==========================
// CONFIGURA TU SUPABASE
// ==========================
let SUPABASE_URL = "https://TU_PROYECTO.supabase.co";
let SUPABASE_ANON_KEY = "TU_KEY_AQUI";

// Cliente global de Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
