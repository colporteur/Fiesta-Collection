// The one database client every page shares.
//
// The name is historical: the app moved from Supabase to Neon in January 2027.
// Neon's Supabase-compatible client gives the same `.from()` queries and
// `.auth` methods, so the pages did not have to change.
import { createClient } from '@neon/neon-js/supabase'

// Safe to ship to the browser: both addresses are useless without a sign-in.
const DATA_API_URL =
  import.meta.env.VITE_NEON_DATA_API_URL ||
  'https://ep-green-cloud-ad7v52pp.apirest.c-2.us-east-1.aws.neon.tech/neondb/rest/v1'

// Sign-in goes through this site's own address (see the rewrite in
// vercel.json) so that phones treat its cookie as belonging to this site.
export const supabase = createClient({
  auth: { url: `${window.location.origin}/neon-auth` },
  dataApi: { url: DATA_API_URL }
})
