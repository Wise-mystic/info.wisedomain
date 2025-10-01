
import { supabase } from '@/lib/customSupabaseClient';

    export const setupAdminUser = async () => {
      const email = 'wise-mystic@admin.com';
      const password = '12342@wiseIN';

      // We will attempt to sign up the user. If the user already exists, Supabase will handle it gracefully.
      // This avoids needing admin privileges on the client-side.
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      if (error && error.message.includes('User already registered')) {
        console.log('Admin user already exists.');
      } else if (error) {
        console.error('Error setting up admin user:', error.message);
      } else if (data.user) {
        console.log('Admin user created successfully. A confirmation email may have been sent.');
        // In a real-world scenario, you'd confirm the email. For this setup, we assume it's auto-confirmed or you'll do it via the Supabase dashboard.
      }
    };
