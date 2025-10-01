
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet-async';
    import { useNavigate } from 'react-router-dom';
    import { motion } from 'framer-motion';
    import { useAuth } from '@/contexts/SupabaseAuthContext';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { useToast } from '@/components/ui/use-toast';
    import { Toaster } from '@/components/ui/toaster';
    import { Loader2, LogIn } from 'lucide-react';

    const SignIn = () => {
      const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [loading, setLoading] = useState(false);
      const { signIn } = useAuth();
      const navigate = useNavigate();
      const { toast } = useToast();

      const handleSignIn = async (e) => {
        e.preventDefault();
        setLoading(true);
        const { error } = await signIn(email, password);
        if (error) {
          setLoading(false);
        } else {
          toast({
            title: "Login Successful!",
            description: "Redirecting to the dashboard...",
          });
          setTimeout(() => navigate('/admin'), 1500);
        }
      };

      return (
        <>
          <Helmet>
            <title>Admin Sign In</title>
            <meta name="description" content="Sign in to access the admin dashboard." />
          </Helmet>
          <div className="min-h-screen flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-md glass-effect rounded-2xl shadow-2xl p-8"
            >
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Admin Access
                </h1>
                <p className="text-gray-500">Sign in to manage submissions.</p>
              </div>
              <form onSubmit={handleSignIn} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-white/50"
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white" disabled={loading}>
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <LogIn className="mr-2 h-4 w-4" />
                  )}
                  Sign In
                </Button>
              </form>
            </motion.div>
          </div>
          <Toaster />
        </>
      );
    };

    export default SignIn;
  