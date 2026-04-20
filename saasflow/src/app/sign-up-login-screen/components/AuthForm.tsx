'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, Copy, Check, ArrowRight, Loader2, Zap } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

// ── MOCK CREDENTIALS ──────────────────────────────────────────────────────────
// Backend integration: Replace with Supabase auth.signIn / auth.signUp
const DEMO_ACCOUNTS = [
  {
    role: 'Admin',
    email: 'admin@saasflow.io',
    password: 'Admin@Flow2026',
    redirectTo: '/admin-panel',
  },
  {
    role: 'User',
    email: 'jamie@saasflow.io',
    password: 'User@Flow2026',
    redirectTo: '/dashboard',
  },
];

type TabType = 'login' | 'signup';

interface LoginFormValues {
  email: string;
  password: string;
  remember: boolean;
}

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export default function AuthForm() {
  const [tab, setTab] = useState<TabType>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const router = useRouter();

  const loginForm = useForm<LoginFormValues>({
    defaultValues: { email: '', password: '', remember: false },
  });

  const signupForm = useForm<SignupFormValues>({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', terms: false },
  });

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const autofillCredentials = (account: typeof DEMO_ACCOUNTS[0]) => {
    loginForm.setValue('email', account.email);
    loginForm.setValue('password', account.password);
    setTab('login');
    toast.success(`Autofilled ${account.role} credentials`);
  };

  const onLoginSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    // Backend integration: await supabase.auth.signInWithPassword({ email: data.email, password: data.password })
    await new Promise((r) => setTimeout(r, 1200));

    const match = DEMO_ACCOUNTS.find(
      (a) => a.email === data.email && a.password === data.password
    );

    if (!match) {
      loginForm.setError('email', {
        message: 'Invalid credentials — use the demo accounts below to sign in',
      });
      setIsLoading(false);
      return;
    }

    toast.success(`Welcome back! Redirecting to ${match.role} workspace...`);
    setTimeout(() => router.push(match.redirectTo), 800);
    setIsLoading(false);
  };

  const onSignupSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    // Backend integration: await supabase.auth.signUp({ email: data.email, password: data.password, options: { data: { name: data.name } } })
    await new Promise((r) => setTimeout(r, 1400));
    toast.success('Account created! Redirecting to your dashboard...');
    setTimeout(() => router.push('/dashboard'), 1000);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* ── Left brand panel ── */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] bg-gradient-to-br from-primary-900 via-primary-700 to-primary-600 relative overflow-hidden flex-col justify-between p-10">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/3" />
          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <AppLogo size={36} />
          <span className="text-white font-semibold text-lg tracking-tight">SaaSFlow</span>
        </div>

        {/* Hero content */}
        <div className="relative">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 mb-6">
            <Zap size={12} className="text-cyan-300" />
            <span className="text-xs text-white/80 font-medium">Trusted by 12,000+ users</span>
          </div>
          <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-4">
            One platform.<br />
            Everything you need.
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-md">
            Create content, track projects, and monitor your analytics — all from a single, beautifully designed workspace.
          </p>

          {/* Feature bullets */}
          <div className="mt-8 space-y-3">
            {[
              'Manage tasks and projects with real-time tracking',
              'Publish and organize content effortlessly',
              'Analytics dashboard with live usage insights',
            ].map((feat, i) => (
              <div key={`feat-${i + 1}`} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-cyan-300" />
                </div>
                <span className="text-white/75 text-sm">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-5">
          <p className="text-white/85 text-sm leading-relaxed mb-3">
            "SaaSFlow replaced three separate tools for us. Our team's productivity jumped 40% in the first month."
          </p>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-primary-400 flex items-center justify-center text-white text-xs font-semibold">
              MK
            </div>
            <div>
              <p className="text-white text-xs font-medium">Marcus Kim</p>
              <p className="text-white/50 text-xs">Head of Product, Velotek</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 sm:px-10 lg:px-12 xl:px-16 py-10 bg-white overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <AppLogo size={32} />
          <span className="font-semibold text-slate-900">SaaSFlow</span>
        </div>

        <div className="w-full max-w-md">
          <h2 className="text-2xl font-semibold text-slate-900 mb-1">
            {tab === 'login' ? 'Sign in to your account' : 'Create your account'}
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            {tab === 'login' ?'Enter your credentials to access your workspace' :'Start your free workspace in less than a minute'}
          </p>

          {/* Tab switcher */}
          <div className="flex bg-slate-100 rounded-lg p-1 mb-6">
            {(['login', 'signup'] as TabType[]).map((t) => (
              <button
                key={`tab-${t}`}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  tab === t
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {t === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* ── Login Form ── */}
          {tab === 'login' && (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  {...loginForm.register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                  })}
                  className={`w-full px-3.5 py-2.5 rounded-btn border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 ${
                    loginForm.formState.errors.email ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                />
                {loginForm.formState.errors.email && (
                  <p className="mt-1.5 text-xs text-red-600">{loginForm.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <button type="button" className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    {...loginForm.register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Password must be at least 6 characters' },
                    })}
                    className={`w-full px-3.5 py-2.5 pr-10 rounded-btn border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 ${
                      loginForm.formState.errors.password ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p className="mt-1.5 text-xs text-red-600">{loginForm.formState.errors.password.message}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  {...loginForm.register('remember')}
                  className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">
                  Remember me for 30 days
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 active:scale-[0.98] text-white font-medium text-sm py-2.5 rounded-btn transition-all duration-150 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    Sign in to workspace
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setTab('signup')}
                  className="text-primary-600 font-medium hover:text-primary-700"
                >
                  Sign up free
                </button>
              </p>
            </form>
          )}

          {/* ── Signup Form ── */}
          {tab === 'signup' && (
            <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
              <div>
                <label htmlFor="signup-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  {...signupForm.register('name', {
                    required: 'Name is required',
                    minLength: { value: 2, message: 'Name must be at least 2 characters' },
                  })}
                  className={`w-full px-3.5 py-2.5 rounded-btn border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 ${
                    signupForm.formState.errors.name ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                />
                {signupForm.formState.errors.name && (
                  <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  {...signupForm.register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                  })}
                  className={`w-full px-3.5 py-2.5 rounded-btn border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 ${
                    signupForm.formState.errors.email ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                />
                {signupForm.formState.errors.email && (
                  <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-password" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <p className="text-xs text-slate-400 mb-1.5">At least 8 characters with a number and symbol</p>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Create a strong password"
                    {...signupForm.register('password', {
                      required: 'Password is required',
                      minLength: { value: 8, message: 'Minimum 8 characters required' },
                      pattern: {
                        value: /^(?=.*[0-9])(?=.*[!@#$%^&*])/,
                        message: 'Must include a number and a symbol',
                      },
                    })}
                    className={`w-full px-3.5 py-2.5 pr-10 rounded-btn border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 ${
                      signupForm.formState.errors.password ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {signupForm.formState.errors.password && (
                  <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.password.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="signup-confirm" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="signup-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    {...signupForm.register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: (val) =>
                        val === signupForm.watch('password') || 'Passwords do not match',
                    })}
                    className={`w-full px-3.5 py-2.5 pr-10 rounded-btn border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 ${
                      signupForm.formState.errors.confirmPassword ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {signupForm.formState.errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.confirmPassword.message}</p>
                )}
              </div>

              <div className="flex items-start gap-2">
                <input
                  id="terms"
                  type="checkbox"
                  {...signupForm.register('terms', { required: 'You must accept the terms' })}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed">
                  I agree to the{' '}
                  <span className="text-primary-600 font-medium cursor-pointer hover:underline">Terms of Service</span>
                  {' '}and{' '}
                  <span className="text-primary-600 font-medium cursor-pointer hover:underline">Privacy Policy</span>
                </label>
              </div>
              {signupForm.formState.errors.terms && (
                <p className="text-xs text-red-600">{signupForm.formState.errors.terms.message}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 active:scale-[0.98] text-white font-medium text-sm py-2.5 rounded-btn transition-all duration-150 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    Create free account
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setTab('login')}
                  className="text-primary-600 font-medium hover:text-primary-700"
                >
                  Sign in
                </button>
              </p>
            </form>
          )}

          {/* ── Demo credentials box ── */}
          <div className="mt-6 border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Demo Accounts</span>
              <span className="text-xs text-slate-400 ml-1">— click to autofill</span>
            </div>
            <div className="divide-y divide-slate-100">
              {DEMO_ACCOUNTS.map((account) => (
                <div
                  key={`demo-${account.role.toLowerCase()}`}
                  className="px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-badge ${
                        account.role === 'Admin' ?'bg-primary-50 text-primary-700 border border-primary-200' :'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {account.role}
                    </span>
                    <div>
                      <p className="text-xs font-mono text-slate-700">{account.email}</p>
                      <p className="text-xs font-mono text-slate-400">{account.password}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(account.email, `email-${account.role}`)}
                      className="p-1.5 rounded-md hover:bg-slate-200 transition-colors text-slate-400 hover:text-slate-600"
                      title="Copy email"
                    >
                      {copiedField === `email-${account.role}` ? (
                        <Check size={12} className="text-green-600" />
                      ) : (
                        <Copy size={12} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => autofillCredentials(account)}
                      className="text-xs bg-primary-600 hover:bg-primary-700 text-white px-2.5 py-1 rounded-md font-medium transition-colors"
                    >
                      Use
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}