// Publishable keys are public by design; RLS protects the data.
export const CONFIG = location.hostname === '127.0.0.1'
  ? { url: 'http://127.0.0.1:54521', key: 'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH' }
  : { url: 'https://wtuheqqyndrukvcxunwl.supabase.co', key: 'sb_publishable_YSUYCgRZsPYvHz1fFqgPPg_3Uh4FNXO' }
