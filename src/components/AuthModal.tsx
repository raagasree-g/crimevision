import React, { useState } from 'react';
import {
  Shield,
  Eye,
  Lock,
  Mail,
  User,
  Building2,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Sparkles,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import { CaptchaModal } from './CaptchaModal';
import { CaptchaState, UserProfile } from '../types';

interface AuthModalProps {
  onAuthenticate: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onAuthenticate }) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');

  // Form Fields
  const [email, setEmail] = useState('commander.vance@crimevision.gov');
  const [password, setPassword] = useState('••••••••••••');
  const [fullName, setFullName] = useState('Commander Alex Vance');
  const [organization, setOrganization] = useState('Metropolitan Threat Response Agency');

  // Captcha State
  const [captcha, setCaptcha] = useState<CaptchaState>({
    isVerified: false,
    isLoading: false,
    showPuzzle: false,
    selectedPuzzleTiles: [],
    puzzleCategory: 'Security Cameras',
    puzzleSuccess: false,
  });

  const handleCheckboxClick = () => {
    if (captcha.isVerified) return;

    setCaptcha((prev) => ({ ...prev, isLoading: true }));

    // Simulate short initial check, then open puzzle challenge for true interactive feel
    setTimeout(() => {
      setCaptcha((prev) => ({
        ...prev,
        isLoading: false,
        showPuzzle: true,
      }));
    }, 800);
  };

  const handlePuzzleVerified = () => {
    setCaptcha({
      isVerified: true,
      isLoading: false,
      showPuzzle: false,
      selectedPuzzleTiles: [],
      puzzleCategory: 'Security Cameras',
      puzzleSuccess: true,
    });
  };

  const handleQuickDemoLogin = () => {
    // Instantly fill and verify for immediate testing
    setEmail('commander.vance@crimevision.gov');
    setPassword('CyberSecurity2026!');
    setCaptcha((prev) => ({ ...prev, isVerified: true, showPuzzle: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captcha.isVerified) return;

    const user: UserProfile = {
      name: activeTab === 'signup' ? fullName : 'Commander Alex Vance',
      email: email,
      organization: activeTab === 'signup' ? organization : 'Metropolitan Threat Command',
      role: activeTab === 'signup' ? 'Senior Security Analyst' : 'Chief Intelligence Officer',
      clearanceLevel: 'LEVEL 5 - TOP SECRET',
    };

    onAuthenticate(user);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,240,255,0.15),rgba(255,255,255,0))] text-zinc-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans selection:bg-[#D4D4D8] selection:text-black">
      {/* Top Ambient Glow & Grid lines overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#27272A0a_1px,transparent_1px),linear-gradient(to_bottom,#27272A0a_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 my-auto mx-auto w-full max-w-md">
        {/* Branding Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 text-[#D4D4D8] mb-4 shadow-xl shadow-[#D4D4D8]/10 group transition-all duration-300 hover:scale-105">
            <Eye className="w-9 h-9 animate-pulse" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2">
            CRIMEVISION <span className="text-[#D4D4D8] font-mono text-xl sm:text-2xl">AI</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#A1A1AA] font-medium mt-1.5 max-w-sm mx-auto">
            Transforming Crime Data into Actionable Intelligence
          </p>
        </div>

        {/* Authentication Card */}
        <div className="bg-[#18181B]/90 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-zinc-600 via-[#D4D4D8] to-zinc-400" />

          {/* Quick Demo Login Pill */}
          <div className="mb-6 bg-[#D4D4D8]/10 border border-[#D4D4D8]/20 rounded-xl p-3 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-[#D4D4D8]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="font-medium text-zinc-200">Testing preview mode?</span>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              className="px-2.5 py-1 rounded-lg bg-[#D4D4D8] text-zinc-950 font-mono font-bold hover:bg-[#A1A1AA] transition-colors"
            >
              Auto-Fill & Verify
            </button>
          </div>

          {/* Sign In / Sign Up Tabs */}
          <div className="grid grid-cols-2 p-1 bg-[#27272A] rounded-xl mb-6 border border-zinc-700/60">
            <button
              type="button"
              onClick={() => setActiveTab('signin')}
              className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'signin'
                  ? 'bg-[#0A0A0A] text-[#D4D4D8] shadow-md shadow-black/40 border border-[#D4D4D8]/30'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('signup')}
              className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                activeTab === 'signup'
                  ? 'bg-[#0A0A0A] text-[#D4D4D8] shadow-md shadow-black/40 border border-[#D4D4D8]/30'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Conditional Sign Up fields */}
            {activeTab === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">
                    FULL NAME / TITLE
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Agent Sarah Connor"
                      className="w-full bg-[#0A0A0A] border border-zinc-700 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-[#D4D4D8] focus:ring-1 focus:ring-[#D4D4D8] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">
                    ORGANIZATION / AGENCY
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Metro Intelligence Unit"
                      className="w-full bg-[#0A0A0A] border border-zinc-700 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-[#D4D4D8] focus:ring-1 focus:ring-[#D4D4D8] transition-all"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">
                OFFICIAL EMAIL ADDRESS
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@agency.gov"
                  className="w-full bg-[#0A0A0A] border border-zinc-700 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-[#D4D4D8] focus:ring-1 focus:ring-[#D4D4D8] transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-mono text-zinc-400">PASSWORD</label>
                {activeTab === 'signin' && (
                  <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[11px] text-[#D4D4D8] hover:underline">
                    Reset Password
                  </a>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0A0A0A] border border-zinc-700 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white focus:outline-none focus:border-[#D4D4D8] focus:ring-1 focus:ring-[#D4D4D8] transition-all"
                />
              </div>
            </div>

            {/* CUSTOM "I am not a robot" reCAPTCHA box */}
            <div className="pt-2">
              <div className="bg-[#27272A]/80 border border-zinc-700 rounded-xl p-3.5 flex items-center justify-between shadow-inner">
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={handleCheckboxClick}
                    disabled={captcha.isVerified || captcha.isLoading}
                    className={`w-7 h-7 rounded-md border-2 transition-all flex items-center justify-center focus:outline-none ${
                      captcha.isVerified
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400 scale-105'
                        : captcha.isLoading
                        ? 'border-[#D4D4D8] bg-[#D4D4D8]/10'
                        : 'border-zinc-500 hover:border-[#D4D4D8] bg-[#0A0A0A]'
                    }`}
                  >
                    {captcha.isLoading ? (
                      <Loader2 className="w-4 h-4 text-[#D4D4D8] animate-spin" />
                    ) : captcha.isVerified ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 stroke-[2.5]" />
                    ) : null}
                  </button>
                  <span className="text-xs sm:text-sm text-zinc-200 font-medium">
                    {captcha.isVerified ? 'Verification Complete' : 'I am not a robot'}
                  </span>
                </div>

                {/* reCAPTCHA Brand Watermark */}
                <div className="flex flex-col items-end text-zinc-500 text-[9px] font-mono select-none">
                  <Shield className="w-4 h-4 text-[#D4D4D8] mb-0.5" />
                  <span>CRIMEVISION</span>
                  <span className="text-[8px] text-zinc-600">reCAPTCHA v3</span>
                </div>
              </div>
            </div>

            {/* Access Dashboard CTA Button */}
            <button
              type="submit"
              disabled={!captcha.isVerified}
              className={`w-full py-3.5 px-4 rounded-xl font-mono text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-2 mt-4 ${
                captcha.isVerified
                  ? 'bg-gradient-to-r from-[#D4D4D8] to-zinc-500 text-zinc-950 hover:opacity-95 shadow-lg shadow-[#D4D4D8]/25 cursor-pointer active:scale-[0.99]'
                  : 'bg-zinc-800 text-zinc-500 border border-zinc-700/50 cursor-not-allowed opacity-60'
              }`}
            >
              <span>{activeTab === 'signin' ? 'Access Intelligence Dashboard' : 'Create Security Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Security Notice Footer */}
          <div className="mt-6 pt-4 border-t border-zinc-800 text-center text-[11px] text-zinc-500 flex items-center justify-center space-x-1.5">
            <KeyRound className="w-3.5 h-3.5 text-[#D4D4D8]" />
            <span>256-Bit Encrypted GovNet Connection • MFA Required</span>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="relative z-10 text-center text-[11px] text-zinc-600 font-mono py-2">
        CRIMEVISION AI Platform v4.8 • Enterprise Security & Intelligence Operations
      </div>

      {/* Interactive Captcha Visual Challenge Modal */}
      <CaptchaModal
        isOpen={captcha.showPuzzle}
        onClose={() => setCaptcha((prev) => ({ ...prev, showPuzzle: false }))}
        onVerifySuccess={handlePuzzleVerified}
      />
    </div>
  );
};
