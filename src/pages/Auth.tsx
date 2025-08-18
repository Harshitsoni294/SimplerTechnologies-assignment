import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useProfiles } from '@/hooks/useProfiles';
import { useToast } from '@/hooks/use-toast';
import { PasswordValidation } from '@/components/PasswordValidation';
import { EmailVerificationModal } from '@/components/EmailVerificationModal';
import { LogIn, UserPlus, Sparkles, Shield, Zap, Users } from 'lucide-react';

export const Auth = () => {
  const { user, signUp, signIn } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { loading: profilesLoading, count: profilesCount, recentProfiles, error: profilesError } = useProfiles();
  
  const [signUpForm, setSignUpForm] = useState({
    fullName: '',
    email: '',
    password: '',
  });
  
  const [signInForm, setSignInForm] = useState({
    email: '',
    password: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState('');

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  // Page now uses global particles from App

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signUpForm.fullName.trim()) {
      toast({
        title: 'Missing Information',
        description: 'Full name is required to create your account',
        variant: 'destructive',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signUpForm.email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      return;
    }

    const hasLowercase = /[a-z]/.test(signUpForm.password);
    const hasUppercase = /[A-Z]/.test(signUpForm.password);
    const hasMinLength = signUpForm.password.length >= 6;

    if (!hasLowercase || !hasUppercase || !hasMinLength) {
      toast({
        title: 'Password Requirements',
        description: 'Please meet all password requirements below',
        variant: 'destructive',
      });
      return;
    }

    // Check if email already belongs to a verified user
    setLoading(true);
    const { data: existing, error: checkErr } = await supabase
      .from('profiles')
      .select('id, email_verified')
      .eq('email', signUpForm.email)
      .limit(1)
      .maybeSingle();

    if (!checkErr && existing && (existing as any).email_verified === true) {
      setLoading(false);
      toast({
        title: 'Email Already In Use',
        description: 'This email is already registered and verified. Please sign in instead.',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await signUp(signUpForm.email, signUpForm.password, signUpForm.fullName);
    
    if (error) {
      const msg = String(error.message || '').toLowerCase();
      const already = msg.includes('already') || msg.includes('registered') || msg.includes('exists');
      toast({
        title: already ? 'Email Already In Use' : 'Sign Up Failed',
        description: already
          ? 'This email is already registered. If you haven\'t verified yet, please check your inbox for the verification email.'
          : error.message,
        variant: 'destructive',
      });
    } else {
      setVerificationEmail(signUpForm.email);
      setShowEmailModal(true);
      setSignUpForm({ fullName: '', email: '', password: '' });
      toast({
        title: 'Account Created! 🎉',
        description: 'Please check your email to verify your account.',
      });
    }
    
    setLoading(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await signIn(signInForm.email, signInForm.password);
    
    if (error) {
      toast({
        title: 'Sign In Failed',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Welcome Back! 🚀',
        description: 'Successfully signed in to your account.',
      });
    }
    
    setLoading(false);
  };

  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption and security protocols"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance across all devices"
    },
    {
      icon: Users,
      title: "Global Community",
      description: "Connect with innovators worldwide"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Welcome Section */}
          <div className="hidden lg:block space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">Join the Future</span>
              </div>
              
              <h1 className="text-5xl font-bold leading-tight text-gray-900">
                Welcome to{' '}
                <span className="text-blue-600 block">Simpler Technologies</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Join thousands of innovators who are building the future of technology. 
                Experience cutting-edge tools designed for creators, entrepreneurs, and visionaries.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-200 hover:shadow-md transition">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                    <feature.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Proof */}
            <div className="p-6 rounded-xl bg-white border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  {profilesLoading && (
                    [1,2,3,4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200"></div>
                    ))
                  )}
                  {!profilesLoading && (recentProfiles ?? []).slice(0, 4).map((p) => (
                    <div key={p.id} className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-medium text-gray-700">
                      {(p.full_name?.[0] || p.email?.[0] || 'U').toUpperCase()}
                    </div>
                  ))}
                  {!profilesLoading && Array.isArray(recentProfiles) && recentProfiles.length > 4 && (
                    <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-[10px] font-medium text-gray-700">
                      +{recentProfiles.length - 4}
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{(profilesCount ?? 0).toLocaleString()}+ Verified Users</p>
                  <p className="text-xs text-gray-600">{profilesError ? 'Unable to load live stats' : 'Join our growing community'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Auth Forms */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div>
              <div>
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold text-gray-900">
                      <span className="text-blue-600">Get Started</span>
                    </CardTitle>
                    <CardDescription className="text-lg text-gray-600">
                      Create your account or sign in to continue
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="signin" className="space-y-6">
                      <TabsList className="grid w-full grid-cols-2 bg-gray-100 rounded-lg p-1">
                        <TabsTrigger 
                          value="signin" 
                          className="data-[state=active]:bg-blue-500 data-[state=active]:text-white transition-all duration-300"
                        >
                          <LogIn className="h-4 w-4 mr-2" />
                          Sign In
                        </TabsTrigger>
                        <TabsTrigger 
                          value="signup"
                          className="data-[state=active]:bg-blue-500 data-[state=active]:text-white transition-all duration-300"
                        >
                          <UserPlus className="h-4 w-4 mr-2" />
                          Sign Up
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="signin" className="space-y-6">
                        <form onSubmit={handleSignIn} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="signin-email" className="text-base font-medium text-gray-800">Email Address</Label>
                            <Input
                              id="signin-email"
                              type="email"
                              value={signInForm.email}
                              onChange={(e) =>
                                setSignInForm({ ...signInForm, email: e.target.value })
                              }
                              className="h-12 text-base bg-white text-black placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="your.email@example.com"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="signin-password" className="text-base font-medium text-gray-800">Password</Label>
                            <Input
                              id="signin-password"
                              type="password"
                              value={signInForm.password}
                              onChange={(e) =>
                                setSignInForm({ ...signInForm, password: e.target.value })
                              }
                              className="h-12 text-base bg-white text-black placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Enter your password"
                              required
                            />
                          </div>
                          <Button 
                            type="submit" 
                            className="w-full h-12 text-base bg-blue-500 hover:bg-blue-600 text-white" 
                            disabled={loading}
                          >
                            {loading ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                                Signing In...
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <LogIn className="h-4 w-4" />
                                Sign In
                              </div>
                            )}
                          </Button>
                        </form>
                      </TabsContent>
                      
                      <TabsContent value="signup" className="space-y-6">
                        <form onSubmit={handleSignUp} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="signup-name" className="text-base font-medium text-gray-800">Full Name</Label>
                            <Input
                              id="signup-name"
                              type="text"
                              value={signUpForm.fullName}
                              onChange={(e) =>
                                setSignUpForm({ ...signUpForm, fullName: e.target.value })
                              }
                              className="h-12 text-base bg-white text-black placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Your full name"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="signup-email" className="text-base font-medium text-gray-800">Email Address</Label>
                            <Input
                              id="signup-email"
                              type="email"
                              value={signUpForm.email}
                              onChange={(e) =>
                                setSignUpForm({ ...signUpForm, email: e.target.value })
                              }
                              className="h-12 text-base bg-white text-black placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="your.email@example.com"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="signup-password" className="text-base font-medium text-gray-800">Password</Label>
                            <Input
                              id="signup-password"
                              type="password"
                              value={signUpForm.password}
                              onChange={(e) =>
                                setSignUpForm({ ...signUpForm, password: e.target.value })
                              }
                              className="h-12 text-base bg-white text-black placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Create a strong password"
                              required
                            />
                            <PasswordValidation password={signUpForm.password} />
                          </div>
                          <Button 
                            type="submit" 
                            className="w-full h-12 text-base bg-blue-500 hover:bg-blue-600 text-white" 
                            disabled={loading}
                          >
                            {loading ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                                Creating Account...
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <UserPlus className="h-4 w-4" />
                                Create Account
                              </div>
                            )}
                          </Button>
                        </form>
                      </TabsContent>
                    </Tabs>

                    <div className="mt-6 text-center">
                      <p className="text-xs text-gray-500">
                        By continuing, you agree to our{' '}
                        <span className="text-blue-600 hover:underline cursor-pointer">Terms of Service</span>{' '}
                        and{' '}
                        <span className="text-blue-600 hover:underline cursor-pointer">Privacy Policy</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EmailVerificationModal
        isOpen={showEmailModal}
        onOpenChange={setShowEmailModal}
        email={verificationEmail}
      />
    </div>
  );
};