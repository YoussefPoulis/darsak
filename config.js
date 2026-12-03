// Supabase connection for the Darsak website.
// The publishable key is safe to put here: the database security rules protect your data.
// NEVER put the secret key, Daily key or Paymob keys in this file.
window.DARSAK_CONFIG = {
  SUPABASE_URL: "https://vyxqihzabmdrieoxmbrv.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_41hVpZcbGmb0-qmIGhZKTQ_tHIgwe22",
  // Turn to true after the Paymob functions and secrets are set up.
  PAYMENTS_ENABLED: false,
  // Each browser tab keeps its own login (handy for testing admin/teacher/student side by side).
  PER_TAB_LOGIN: true,
};
