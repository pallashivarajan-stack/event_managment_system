export const lovable = {
  auth: {
    signInWithOAuth: async (provider: "google", options?: { redirect_uri?: string }) => {
      // Placeholder implementation for Lovable Cloud auth
      console.warn("Lovable auth not configured. Set up VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
      return { error: null, redirected: false };
    },
  },
};
