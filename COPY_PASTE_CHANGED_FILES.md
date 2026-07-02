# Copy/Paste Changed Files

Use the sections below as full file replacements. Keep each path exactly as shown.

## `package.json`

```json
{
  "name": "golden-cross-realty",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --quiet",
    "lint:fix": "eslint . --fix",
    "typecheck": "tsc -p ./jsconfig.json",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hello-pangea/dnd": "^17.0.0",
    "@hookform/resolvers": "^4.1.2",
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.6",
    "@radix-ui/react-aspect-ratio": "^1.1.2",
    "@radix-ui/react-avatar": "^1.1.3",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.3",
    "@radix-ui/react-context-menu": "^2.2.6",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-dropdown-menu": "^2.1.6",
    "@radix-ui/react-hover-card": "^1.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-menubar": "^1.1.6",
    "@radix-ui/react-navigation-menu": "^1.2.5",
    "@radix-ui/react-popover": "^1.1.6",
    "@radix-ui/react-progress": "^1.1.2",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.3",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slider": "^1.2.3",
    "@radix-ui/react-slot": "^1.1.2",
    "@radix-ui/react-switch": "^1.1.3",
    "@radix-ui/react-tabs": "^1.1.3",
    "@radix-ui/react-toast": "^1.2.2",
    "@radix-ui/react-toggle": "^1.1.2",
    "@radix-ui/react-toggle-group": "^1.1.2",
    "@radix-ui/react-tooltip": "^1.1.8",
    "@stripe/react-stripe-js": "^3.0.0",
    "@stripe/stripe-js": "^5.2.0",
    "@tanstack/react-query": "^5.84.1",
    "canvas-confetti": "^1.9.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.0.0",
    "date-fns": "^3.6.0",
    "embla-carousel-react": "^8.5.2",
    "framer-motion": "^11.16.4",
    "html2canvas": "^1.4.1",
    "input-otp": "^1.4.2",
    "jspdf": "^4.2.1",
    "lodash": "^4.17.21",
    "lucide-react": "^0.475.0",
    "moment": "^2.30.1",
    "next-themes": "^0.4.4",
    "react": "^18.2.0",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.54.2",
    "react-hot-toast": "^2.6.0",
    "react-leaflet": "^4.2.1",
    "react-markdown": "^9.0.1",
    "react-quill": "^2.0.0",
    "react-resizable-panels": "^2.1.7",
    "react-router-dom": "^6.26.0",
    "recharts": "^2.15.4",
    "sonner": "^2.0.1",
    "tailwind-merge": "^3.0.2",
    "tailwindcss-animate": "^1.0.7",
    "three": "^0.171.0",
    "vaul": "^1.1.2",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "@eslint/js": "^9.19.0",
    "@types/node": "^22.13.5",
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "baseline-browser-mapping": "^2.8.32",
    "eslint": "^9.19.0",
    "eslint-plugin-react": "^7.37.4",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.18",
    "eslint-plugin-unused-imports": "^4.3.0",
    "globals": "^15.14.0",
    "postcss": "^8.5.3",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.8.2",
    "vite": "^6.1.0"
  }
}

```

## `vite.config.js`

```jsx
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },
});

```

## `src/App.jsx`

```jsx
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';

import SiteLayout from '@/components/layout/SiteLayout';
import Home from '@/pages/Home';
import Buy from '@/pages/Buy';
import Sell from '@/pages/Sell';
import MeetTheTeam from '@/pages/MeetTheTeam';
import Contact from '@/pages/Contact';
import Testimonials from '@/pages/Testimonials';
import Locations from '@/pages/Locations';
import LocationDetail from '@/pages/LocationDetail';
import Resources from '@/pages/Resources';
import WhyListWithUs from '@/pages/WhyListWithUs';
import FreeHomeEvaluation from '@/pages/FreeHomeEvaluation';
import TradeInProgram from '@/pages/TradeInProgram';
import SoldProperties from '@/pages/SoldProperties';
import PropertyType from '@/pages/PropertyType';
import MortgageCalculator from '@/pages/MortgageCalculator';
import BuyersGuide from '@/pages/BuyersGuide';
import SellersGuide from '@/pages/SellersGuide';
import Blog from '@/pages/Blog';
import PartneredBuilders from '@/pages/PartneredBuilders';
import Events from '@/pages/Events';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import Terms from '@/pages/Terms';
import About from '@/pages/About';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#1A1A1A]">
        <div className="w-8 h-8 border-4 border-[#F0C96E]/20 border-t-[#F0C96E] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    }
  }

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/buy/:type" element={<PropertyType />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/meet-the-team" element={<MeetTheTeam />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/locations/:slug" element={<LocationDetail />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/why-list-with-us" element={<WhyListWithUs />} />
        <Route path="/free-home-evaluation" element={<FreeHomeEvaluation />} />
        <Route path="/trade-in-program" element={<TradeInProgram />} />
        <Route path="/sold-properties" element={<SoldProperties />} />
        <Route path="/resources/mortgage-calculator" element={<MortgageCalculator />} />
        <Route path="/resources/buyers-guide" element={<BuyersGuide />} />
        <Route path="/resources/sellers-guide" element={<SellersGuide />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/partnered-builders" element={<PartneredBuilders />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
```

## `src/lib/AuthContext.jsx`

```jsx
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { getCurrentUser, logout as clearLocalSession } from '@/lib/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [appPublicSettings, setAppPublicSettings] = useState({ auth_required: false });

  const checkUserAuth = useCallback(async () => {
    setIsLoadingAuth(true);
    setAuthError(null);

    try {
      const currentUser = getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(Boolean(currentUser));
      setAuthChecked(true);
    } catch (error) {
      console.error('User auth check failed:', error);
      setUser(null);
      setIsAuthenticated(false);
      setAuthError({
        type: 'unknown',
        message: error.message || 'Authentication check failed',
      });
      setAuthChecked(true);
    } finally {
      setIsLoadingAuth(false);
    }
  }, []);

  const checkAppState = useCallback(async () => {
    setIsLoadingPublicSettings(false);
    setAppPublicSettings({ auth_required: false });
    await checkUserAuth();
  }, [checkUserAuth]);

  useEffect(() => {
    checkAppState();
  }, [checkAppState]);

  const logout = (shouldRedirect = true) => {
    clearLocalSession();
    setUser(null);
    setIsAuthenticated(false);

    if (shouldRedirect) {
      window.location.href = '/';
    }
  };

  const navigateToLogin = () => {
    const redirect = encodeURIComponent(`${window.location.pathname}${window.location.search}`);
    window.location.href = `/login?redirect=${redirect}`;
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      authChecked,
      logout,
      navigateToLogin,
      checkUserAuth,
      checkAppState,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

```

## `src/lib/PageNotFound.jsx`

```jsx
import { useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';

export default function PageNotFound() {
    const location = useLocation();
    const pageName = location.pathname.substring(1);
    const { isAuthenticated, user } = useAuth();

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
            <div className="max-w-md w-full">
                <div className="text-center space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-7xl font-light text-slate-300">404</h1>
                        <div className="h-0.5 w-16 bg-slate-200 mx-auto"></div>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl font-medium text-slate-800">
                            Page Not Found
                        </h2>
                        <p className="text-slate-600 leading-relaxed">
                            The page <span className="font-medium text-slate-700">"{pageName}"</span> could not be found in this application.
                        </p>
                    </div>

                    {isAuthenticated && user?.role === 'admin' && (
                        <div className="mt-8 p-4 bg-slate-100 rounded-lg border border-slate-200">
                            <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5">
                                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                </div>
                                <div className="text-left space-y-1">
                                    <p className="text-sm font-medium text-slate-700">Admin Note</p>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        This route is not currently configured. Add the page to the router before linking to it publicly.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pt-6">
                        <button
                            onClick={() => window.location.href = '/'}
                            className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Go Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

```

## `src/lib/authService.js`

```jsx
const STORAGE_KEYS = {
  users: "gcr_local_users",
  currentUser: "gcr_current_user",
  pendingEmail: "gcr_pending_verification_email",
  pendingCode: "gcr_pending_verification_code",
  resetEmail: "gcr_pending_reset_email",
};

const DEFAULT_CODE = "000000";

const canUseStorage = () => typeof window !== "undefined" && window.localStorage;

const readJson = (key, fallback) => {
  if (!canUseStorage()) return fallback;

  try {
    return JSON.parse(window.localStorage.getItem(key) || JSON.stringify(fallback));
  } catch (error) {
    console.warn("Could not read local auth data", error);
    return fallback;
  }
};

const writeJson = (key, value) => {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

const getUsers = () => readJson(STORAGE_KEYS.users, []);
const setUsers = (users) => writeJson(STORAGE_KEYS.users, users);

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

export const getCurrentUser = () => readJson(STORAGE_KEYS.currentUser, null);

export const login = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = getUsers().find((item) => item.email === normalizedEmail && item.password === password);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const safeUser = sanitizeUser(user);
  writeJson(STORAGE_KEYS.currentUser, safeUser);
  return safeUser;
};

export const register = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account with that email already exists");
  }

  const user = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    email: normalizedEmail,
    password,
    role: "user",
    verified: false,
    created_at: new Date().toISOString(),
  };

  users.push(user);
  setUsers(users);
  writeJson(STORAGE_KEYS.pendingEmail, normalizedEmail);
  writeJson(STORAGE_KEYS.pendingCode, DEFAULT_CODE);

  return { email: normalizedEmail, verificationCode: DEFAULT_CODE };
};

export const verifyOtp = async ({ email, otpCode }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const pendingEmail = readJson(STORAGE_KEYS.pendingEmail, "");
  const pendingCode = readJson(STORAGE_KEYS.pendingCode, DEFAULT_CODE);

  if (pendingEmail !== normalizedEmail || otpCode !== pendingCode) {
    throw new Error("Invalid verification code");
  }

  const users = getUsers();
  const userIndex = users.findIndex((user) => user.email === normalizedEmail);

  if (userIndex === -1) {
    throw new Error("Account not found");
  }

  users[userIndex] = { ...users[userIndex], verified: true };
  setUsers(users);

  const safeUser = sanitizeUser(users[userIndex]);
  writeJson(STORAGE_KEYS.currentUser, safeUser);
  return safeUser;
};

export const resendOtp = async (email) => {
  writeJson(STORAGE_KEYS.pendingEmail, email.trim().toLowerCase());
  writeJson(STORAGE_KEYS.pendingCode, DEFAULT_CODE);
  return { verificationCode: DEFAULT_CODE };
};

export const resetPasswordRequest = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();
  const exists = getUsers().some((user) => user.email === normalizedEmail);

  if (!exists) {
    throw new Error("No account was found for that email");
  }

  writeJson(STORAGE_KEYS.resetEmail, normalizedEmail);
  return { resetToken: "local-reset" };
};

export const resetPassword = async ({ resetToken, newPassword }) => {
  if (!resetToken) {
    throw new Error("A reset token is required");
  }

  const resetEmail = readJson(STORAGE_KEYS.resetEmail, "");
  const users = getUsers();
  const userIndex = users.findIndex((user) => user.email === resetEmail);

  if (userIndex === -1) {
    throw new Error("No pending reset request was found");
  }

  users[userIndex] = { ...users[userIndex], password: newPassword };
  setUsers(users);
  return sanitizeUser(users[userIndex]);
};

export const loginWithGoogle = async () => {
  throw new Error("Google sign-in needs to be connected to your authentication provider.");
};

export const logout = () => {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(STORAGE_KEYS.currentUser);
};

```

## `src/lib/localSubmissions.js`

```jsx
const STORAGE_KEYS = {
  contacts: "gcr_contact_submissions",
  evaluations: "gcr_home_evaluation_requests",
};

const canUseStorage = () => typeof window !== "undefined" && window.localStorage;

const readList = (key) => {
  if (!canUseStorage()) return [];

  try {
    return JSON.parse(window.localStorage.getItem(key) || "[]");
  } catch (error) {
    console.warn("Could not read saved submissions", error);
    return [];
  }
};

const writeList = (key, list) => {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(list));
};

const saveRecord = async (key, payload) => {
  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    created_at: new Date().toISOString(),
    ...payload,
  };

  const records = readList(key);
  records.push(record);
  writeList(key, records);
  return record;
};

export const saveContactSubmission = (payload) => saveRecord(STORAGE_KEYS.contacts, payload);

export const saveHomeEvaluation = (payload) => saveRecord(STORAGE_KEYS.evaluations, payload);

export const getSavedSubmissions = () => ({
  contacts: readList(STORAGE_KEYS.contacts),
  evaluations: readList(STORAGE_KEYS.evaluations),
});

```

## `src/pages/About.jsx`

```jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, Handshake, Shield, CheckCircle, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/team/golden-cross-team.png";

const VALUES = [
  { icon: Heart, title: "Our Vision", desc: "To inspire confident homeownership through trust and expertise." },
  { icon: Handshake, title: "Our Mission", desc: "To guide every client toward their ideal property choice." },
  { icon: Shield, title: "Our Motto", desc: "To serve with honesty, care, and lasting dedication." },
];

const SERVICES = [
  { num: "01", title: "Property Buying Assistance", desc: "Helping you find and secure your perfect home in Conroe, Willis, or Montgomery County easily. From viewing to closing, we make every step simple and stress-free." },
  { num: "02", title: "Property Selling Services", desc: "Guiding you to sell your property quickly and smartly. We handle marketing, offers, and negotiations to get you the best deal." },
  { num: "03", title: "Real Estate Investment Advisory", desc: "Offering expert advice to grow your real estate wealth across Montgomery County and surrounding Texas communities. Our team helps you choose the right properties for lasting returns." },
  { num: "04", title: "Property Management Services", desc: "Managing your Conroe and Montgomery County properties with care and full transparency. From tenants to maintenance, we take care of every detail for you." },
];

export default function About() {
  return (
    <div className="bg-onyx">
      <PageHero title="About Us" subtitle="A trusted real estate company in Conroe, TX" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">About Golden Cross Realty</p>
              <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Guiding You Home</h2>
              <p className="text-alabaster/50 leading-relaxed mb-4">Golden Cross Realty is a real estate company in Texas. Our main goal is to assist sellers and buyers in marketing and purchasing property for the right price under the best terms.</p>
              <p className="text-alabaster/50 leading-relaxed mb-4">We help homeowners find out the value of their house or property. Ready to find yours? Golden Cross Realty takes pride in connecting clients with properties that truly match their lifestyle and needs.</p>
              <p className="text-alabaster/50 leading-relaxed mb-6">From first-time buyers to seasoned investors, we guide each step with care and market insight. Our focus is on building long-term relationships rooted in trust, local expertise, and exceptional results in the Willis, TX real estate market.</p>
              <div className="flex flex-wrap gap-6">
                {["Top Listed Property", "Simple Online Tour", "24/7 Support"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-gold" />
                    <span className="text-alabaster/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-8">
              <p className="font-heading text-6xl text-gold font-semibold mb-2">15+</p>
              <p className="text-alabaster/40 text-sm tracking-wider uppercase">Years of Experience</p>
              <p className="text-alabaster/50 text-sm mt-6 leading-relaxed">Serving Conroe, Willis, Montgomery, The Woodlands, and surrounding Texas communities with trust and dedication.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Values</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Rooted in Values, Committed to Your Journey</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/[0.03] border border-white/5 p-10 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{v.title}</h3>
                <p className="text-alabaster/40 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Services</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Tailored Real Estate Solutions for You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8 flex gap-6"
              >
                <p className="text-gold/50 text-xs flex-shrink-0">{s.num}</p>
                <div>
                  <h3 className="font-heading text-xl text-alabaster mb-3">{s.title}</h3>
                  <p className="text-alabaster/40 text-sm">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Ready to find your perfect property?</h2>
          <p className="text-alabaster/50 max-w-lg mx-auto mb-10">Your dream home or investment in Montgomery County is just one step away.</p>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-flex items-center gap-2">
            Talk to an Agent <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Blog.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/interior-feature.png";

const POSTS = [
  { title: "Top Neighborhoods in Conroe for Families", excerpt: "Discover the best family-friendly neighborhoods in Conroe, TX — from lakefront communities to master-planned developments with top-rated schools.", date: "June 15, 2026", readTime: "5 min", img: "/images/properties/property-residential.png" },
  { title: "Lake Conroe Waterfront Living: What Buyers Need to Know", excerpt: "Everything you need to know about buying waterfront property on Lake Conroe — from flood zones to dock permits and property values.", date: "June 8, 2026", readTime: "7 min", img: "/images/properties/property-luxury.png" },
  { title: "Montgomery County Real Estate Market Update Q2 2026", excerpt: "Inventory levels, average days on market, and pricing trends across Conroe, Willis, Montgomery, and The Woodlands. What buyers and sellers need to know.", date: "June 1, 2026", readTime: "4 min", img: "/images/golden-cross/hero-home.png" },
  { title: "First-Time Homebuyer Programs in Texas", excerpt: "Explore the programs available to help first-time buyers achieve homeownership in the Lone Star State, from FHA loans to down payment assistance.", date: "May 25, 2026", readTime: "6 min", img: "/images/properties/property-land.png" },
  { title: "How to Prepare Your Home for Sale in Conroe", excerpt: "Professional staging can increase your sale price significantly. Our staging experts share their top strategies for maximum impact.", date: "May 18, 2026", readTime: "5 min", img: "/images/properties/property-commercial.png" },
  { title: "Conroe vs Willis vs Montgomery: Where Should You Live?", excerpt: "A detailed comparison of three popular Montgomery County areas. Schools, lifestyle, pricing, and commute times to help you decide.", date: "May 10, 2026", readTime: "8 min", img: "/images/golden-cross/interior-feature.png" },
];

export default function Blog() {
  return (
    <div className="bg-onyx">
      <PageHero title="Blog" subtitle="Market updates, expert insights, and community stories" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POSTS.map((post, i) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[16/10] mb-5">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover lume-shift" />
                </div>
                <div className="flex items-center gap-4 text-alabaster/30 text-xs mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime} read</span>
                </div>
                <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors mb-2">{post.title}</h3>
                <p className="text-alabaster/40 text-sm mb-4">{post.excerpt}</p>
                <span className="text-gold text-sm inline-flex items-center gap-1">Read More <ArrowRight className="w-3 h-3" /></span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Buy.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Home, Building2, Trees, Crown, Search, Shield, Handshake, TrendingUp } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-residential.png";

const TYPES = [
  { title: "Residential", desc: "Houses & villas, apartments & condos, townhouses, and luxury estates in prime Conroe and Montgomery County locations.", icon: Home, path: "/buy/residential", img: "/images/properties/property-residential.png" },
  { title: "Commercial", desc: "Strategically located office spaces, retail shops & malls, hotels & resorts, and warehouses across Montgomery County.", icon: Building2, path: "/buy/commercial", img: "/images/properties/property-commercial.png" },
  { title: "Land & Development", desc: "Residential, commercial, agricultural, and mixed-use land for investors and developers in Conroe, Willis, and The Woodlands.", icon: Trees, path: "/buy/land-development", img: "/images/properties/property-land.png" },
  { title: "Luxury Estates", desc: "Premium waterfront and custom-built estate properties for discerning buyers seeking the finest homes in Texas.", icon: Crown, path: "/buy/luxury", img: "/images/properties/property-luxury.png" },
];

const PROCESS = [
  { icon: Search, title: "Share Preferences", desc: "Tell us what you're looking for — location, size, budget, and lifestyle." },
  { icon: Shield, title: "Guided Tours", desc: "Our agents guide you through listings and tours every step of the way." },
  { icon: Handshake, title: "Offer & Negotiation", desc: "We handle offers and negotiations to secure the best possible deal." },
  { icon: TrendingUp, title: "Close & Move In", desc: "We manage all the paperwork so you enjoy a smooth, stress-free process." },
];

export default function Buy() {
  return (
    <div className="bg-onyx">
      <PageHero title="Properties" subtitle="Find your ideal home in Conroe, Willis, and across Montgomery County, Texas" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Collection</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Every Property Tells a Story</h2>
            <p className="text-alabaster/50 leading-relaxed">Golden Cross Realty takes pride in connecting clients with properties that truly match their lifestyle and needs. From first-time buyers to seasoned investors, we guide each step with care and local market insight across Conroe, Willis, Montgomery, The Woodlands, and surrounding Texas communities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TYPES.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link to={type.path} className="group block relative overflow-hidden h-[400px]">
                  <img src={type.img} alt={type.title} className="w-full h-full object-cover lume-shift" />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <type.icon className="w-6 h-6 text-gold mb-3" />
                    <h3 className="font-heading text-3xl text-alabaster font-semibold mb-2 group-hover:text-gold transition-colors">{type.title}</h3>
                    <p className="text-alabaster/50 text-sm mb-4">{type.desc}</p>
                    <span className="inline-flex items-center gap-2 text-gold text-sm">
                      View More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Journey</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">How We Guide You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <p className="text-gold/50 text-xs mb-2">0{i + 1}</p>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                <p className="text-alabaster/40 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Ready to Find Your Property?</h2>
          <p className="text-alabaster/50 max-w-lg mx-auto mb-10">Let our team match you with the perfect home, investment, or land across Montgomery County.</p>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Talk to an Agent</Link>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/BuyersGuide.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DollarSign, Search, Home, FileText, CheckCircle, Key } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/interior-feature.png";

const STEPS = [
  { icon: DollarSign, title: "Get Pre-Approved", desc: "Before you start looking, get pre-approved for a mortgage. This tells you how much you can afford and shows sellers you're a serious buyer. We can connect you with trusted local lenders." },
  { icon: Search, title: "Share Your Preferences", desc: "Just share your preferences with us, and our agents will guide you through listings and tours — every step of the way. We set up automated search alerts so you never miss a match." },
  { icon: Home, title: "Tour Properties", desc: "Visit homes that match your criteria. Your agent will point out pros, cons, and potential issues you might miss. We help you evaluate each property objectively." },
  { icon: FileText, title: "Make an Offer", desc: "Found the one? We'll craft a competitive offer based on comparable sales, market conditions, and your goals. Our negotiation skills are your biggest advantage." },
  { icon: CheckCircle, title: "Inspections & Paperwork", desc: "Our experts take care of all the legal and financial paperwork so you can enjoy a smooth, stress-free process. We coordinate inspections and protect your interests." },
  { icon: Key, title: "Close & Move In", desc: "At closing, you'll sign the final documents and receive the keys to your new home. We're with you through every signature and beyond." },
];

export default function BuyersGuide() {
  return (
    <div className="bg-onyx">
      <PageHero title="Buyer's Guide" subtitle="Your roadmap to confidently purchasing property in Texas" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Step by Step</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">The Buying Journey</h2>
            <p className="text-alabaster/50 leading-relaxed">At Golden Cross Realty, we specialize in guiding first-time buyers through the entire journey. From understanding market trends to navigating the closing process, our expert team provides personalized support to ensure your home-buying experience is smooth, transparent, and rewarding.</p>
          </div>

          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 bg-white/[0.03] border border-white/5 p-8"
              >
                <div className="flex-shrink-0 w-16 h-16 border border-gold/30 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold/50 text-xs mb-1">Step {i + 1}</p>
                  <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                  <p className="text-alabaster/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Start Your Journey</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Contact.jsx`

```jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { saveContactSubmission } from "@/lib/localSubmissions";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/hero-home.png";

export default function Contact() {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", type: "Buyer", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await saveContactSubmission({ ...form, source_page: "Contact" });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-onyx">
      <PageHero title="Contact Us" subtitle="Your dream home or investment is just one step away." image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Start a Conversation</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Let's Talk</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gold/10 border border-gold/30 p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-alabaster mb-2">Thank You</h3>
                  <p className="text-alabaster/50">A member of Golden Cross Realty will reach out shortly to guide you every step of the way.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">First Name *</label>
                      <input required value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Last Name *</label>
                      <input required value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Phone</label>
                    <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Are you a Buyer or Seller? *</label>
                    <div className="flex gap-4">
                      {["Buyer", "Seller"].map(t => (
                        <button type="button" key={t} onClick={() => setForm({...form, type: t})} className={`px-6 py-3 text-sm border transition-all ${form.type === t ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-alabaster/40 hover:border-white/20"}`}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-2 block">Message</label>
                    <textarea rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none transition-colors resize-none" />
                  </div>
                  <p className="text-alabaster/20 text-xs">By submitting this form, you agree that Golden Cross Realty may use your information to respond to your inquiry and send you updates by email, SMS, or phone. We respect your privacy — your details will never be sold or shared.</p>
                  <button type="submit" disabled={submitting} className="w-full bg-gold text-onyx py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 disabled:opacity-50 font-medium">
                    {submitting ? "Sending..." : <><Send className="w-4 h-4" /> Send Message</>}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:pl-8">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Get in Touch</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Contact Us</h2>
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-alabaster mb-1">3501 N Frazier St</p>
                    <p className="text-alabaster/50 text-sm">Conroe, TX 77303</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href="tel:9365370568" className="text-alabaster hover:text-gold transition-colors">(936) 537-0568</a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href="mailto:Broker@GoldenCrossRealty.com" className="text-alabaster hover:text-gold transition-colors break-all">Broker@GoldenCrossRealty.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                  <p className="text-alabaster">Mon–Sat: 9:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="aspect-video bg-white/[0.03] border border-white/5 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-gold/30 mx-auto mb-2" />
                  <p className="text-alabaster/30 text-sm">Conroe, TX</p>
                  <p className="text-alabaster/20 text-xs mt-1">Guiding You Home</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Events.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/team/golden-cross-team.png";

const EVENTS = [
  { title: "First-Time Homebuyer Workshop", date: "July 15, 2026", time: "10:00 AM – 12:00 PM", location: "Golden Cross Realty Office, Conroe, TX", desc: "Free workshop covering the buying process, financing options, and market insights. Perfect for those taking their first step into homeownership." },
  { title: "Lake Conroe Open House Weekend", date: "July 22-23, 2026", time: "1:00 PM – 5:00 PM", location: "Lake Conroe, TX", desc: "Tour our exclusive waterfront listings on Lake Conroe. Private viewings available by appointment." },
  { title: "Seller Strategy Seminar", date: "August 5, 2026", time: "6:00 PM – 8:00 PM", location: "Golden Cross Realty Office, Conroe, TX", desc: "Learn proven strategies to maximize your home's value. Covers staging, pricing, marketing, and negotiation tactics." },
  { title: "Community Appreciation BBQ", date: "August 19, 2026", time: "11:00 AM – 3:00 PM", location: "Heritage Park, Conroe, TX", desc: "Join Golden Cross Realty for our annual community BBQ. Great food, live music, and a chance to connect with your neighbors and our team." },
];

export default function Events() {
  return (
    <div className="bg-onyx">
      <PageHero title="Events" subtitle="Connect with Golden Cross Realty at upcoming events and workshops" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Upcoming</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Events & Workshops</h2>
          </div>

          <div className="space-y-6">
            {EVENTS.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8 hover:border-gold/30 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-gold/10 border border-gold/20 flex flex-col items-center justify-center">
                    <Calendar className="w-5 h-5 text-gold mb-1" />
                    <p className="text-gold text-xs">{event.date.split(",")[0].split(" ")[0]}</p>
                    <p className="text-gold text-lg font-heading font-semibold">{event.date.split(",")[0].split(" ")[1]}</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl text-alabaster mb-2">{event.title}</h3>
                    <p className="text-alabaster/40 text-sm mb-3">{event.desc}</p>
                    <div className="flex flex-wrap gap-4 text-alabaster/30 text-xs">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                    </div>
                  </div>
                  <Link to="/contact" className="flex-shrink-0 border border-gold/30 px-6 py-3 text-gold text-sm hover:bg-gold/10 transition-all flex items-center gap-2">
                    RSVP <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/ForgotPassword.jsx`

```jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { resetPasswordRequest } from "@/lib/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ArrowLeft, Loader2 } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPasswordRequest(email);
    } catch {
      // Keep the response intentionally generic.
    } finally {
      setLoading(false);
      setSent(true);
    }
  };

  return (
    <AuthLayout
      icon={Mail}
      title="Reset password"
      subtitle="Request a password reset"
      footer={
        <Link to="/login" className="text-primary font-medium hover:underline">
          <ArrowLeft className="w-3 h-3 inline mr-1" />Back to log in
        </Link>
      }
    >
      {sent ? (
        <div className="space-y-3 text-sm text-foreground text-center">
          <p>If an account exists with that email, a reset request has been created.</p>
          <p>
            Temporary local reset path:{" "}
            <Link to="/reset-password?token=local-reset" className="text-primary font-medium hover:underline">
              reset password
            </Link>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoFocus
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12"
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-full h-12 font-medium" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              "Send reset link"
            )}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}

```

## `src/pages/FreeHomeEvaluation.jsx`

```jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Home, TrendingUp, Shield } from "lucide-react";
import { saveHomeEvaluation } from "@/lib/localSubmissions";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-commercial.png";

export default function FreeHomeEvaluation() {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", address: "", city: "", state: "TX", zip: "", property_type: "House", bedrooms: "", bathrooms: "", square_feet: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await saveHomeEvaluation({
        ...form,
        source_page: "Free Home Evaluation",
        bedrooms: form.bedrooms ? Number(form.bedrooms) : undefined,
        bathrooms: form.bathrooms ? Number(form.bathrooms) : undefined,
        square_feet: form.square_feet ? Number(form.square_feet) : undefined,
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="bg-onyx">
      <PageHero title="Free Home Evaluation" subtitle="Curious what your property is really worth?" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Property Details</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Tell Us About Your Property</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gold/10 border border-gold/30 p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-alabaster mb-2">Evaluation Requested</h3>
                  <p className="text-alabaster/50">Our team will prepare your personalized property valuation and reach out shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="First Name *" value={form.first_name} onChange={update("first_name")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input required placeholder="Last Name *" value={form.last_name} onChange={update("last_name")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="email" placeholder="Email *" value={form.email} onChange={update("email")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input placeholder="Phone" value={form.phone} onChange={update("phone")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <input required placeholder="Property Address *" value={form.address} onChange={update("address")} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <div className="grid grid-cols-3 gap-4">
                    <input placeholder="City" value={form.city} onChange={update("city")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input placeholder="State" value={form.state} onChange={update("state")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input placeholder="ZIP" value={form.zip} onChange={update("zip")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <select value={form.property_type} onChange={update("property_type")} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none">
                    {["House", "Apartment", "Condo", "Land", "Farm & Ranch"].map(t => <option key={t} value={t} className="bg-onyx">{t}</option>)}
                  </select>
                  <div className="grid grid-cols-3 gap-4">
                    <input type="number" placeholder="Bedrooms" value={form.bedrooms} onChange={update("bedrooms")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input type="number" placeholder="Bathrooms" value={form.bathrooms} onChange={update("bathrooms")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input type="number" placeholder="Sq Ft" value={form.square_feet} onChange={update("square_feet")} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <textarea rows={3} placeholder="Additional notes..." value={form.notes} onChange={update("notes")} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none resize-none" />
                  <p className="text-alabaster/20 text-xs">By submitting this form, you agree that Golden Cross Realty may use your information to respond to your inquiry. We respect your privacy — your details will never be sold or shared.</p>
                  <button type="submit" disabled={submitting} className="w-full bg-gold text-onyx py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors disabled:opacity-50 font-medium">
                    {submitting ? "Submitting..." : "Request My Free Evaluation"}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white/[0.03] border border-white/5 p-8 sticky top-28">
                <h3 className="font-heading text-2xl text-alabaster mb-6">Why Our Evaluations Stand Out</h3>
                <div className="space-y-6">
                  {[
                    { icon: TrendingUp, title: "Accurate Valuation", desc: "We help homeowners find out the true value of their property." },
                    { icon: Home, title: "Local Expertise", desc: "Our agents know Conroe, Willis, and Montgomery County inside and out." },
                    { icon: Shield, title: "No Obligation", desc: "Get your valuation with zero pressure or commitment." },
                  ].map(item => (
                    <div key={item.title} className="flex gap-4">
                      <item.icon className="w-6 h-6 text-gold flex-shrink-0" />
                      <div>
                        <h4 className="text-alabaster font-heading text-lg mb-1">{item.title}</h4>
                        <p className="text-alabaster/40 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Home.jsx`

```jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Home as HomeIcon, Building2, Trees, Crown, Star, Heart, Shield, Handshake } from "lucide-react";

const HERO_IMG = "/images/golden-cross/hero-home.png";
const INTERIOR_IMG = "/images/golden-cross/interior-feature.png";
const MARBLE_IMG = "/images/golden-cross/feature-marble.png";

const STATS = [
  { value: "15+", label: "Years of Experience" },
  { value: "500+", label: "Properties Sold" },
  { value: "5", label: "Star Reviews" },
  { value: "100%", label: "Client Commitment" },
];

const PROPERTY_TYPES = [
  { title: "Residential", desc: "Houses, villas, apartments, condos, townhouses & luxury estates", icon: HomeIcon, path: "/buy/residential", img: "/images/properties/property-residential.png" },
  { title: "Commercial", desc: "Office spaces, retail shops, hotels, warehouses & industrial", icon: Building2, path: "/buy/commercial", img: "/images/properties/property-commercial.png" },
  { title: "Land & Development", desc: "Residential, commercial, agricultural & mixed-use land", icon: Trees, path: "/buy/land-development", img: "/images/properties/property-land.png" },
  { title: "Luxury Estates", desc: "Premium waterfront and custom-built estate properties", icon: Crown, path: "/buy/luxury", img: "/images/properties/property-luxury.png" },
];

const LOCATIONS = [
  "Conroe", "Willis", "Montgomery", "The Woodlands", "Houston", "Spring",
  "Magnolia", "Tomball", "Huntsville", "Lake Conroe", "New Caney", "Cleveland"
];

const TESTIMONIALS = [
  { name: "Inda Roberts", text: "Jonathan is the best! From start to finish, he made the process super simple and easy! He took me back to the house several times so I could decide on the right paint color and take measurements. If you want someone who is kind, patient, funny and genuine — you've found him!" },
  { name: "Jessica", text: "Knowledgeable, efficient, very good listener to deliver what we wanted on our checklist. We enjoyed working with Jonathan and he helped deliver our new forever home in Walden." },
  { name: "Rick", text: "I successfully purchased property on Lake Conroe. As an out of state client, communication was extremely important, and Jonathan was very timely in keeping information flowing. He treated me fairly throughout the whole process. Highly recommend!" },
];

const VALUES = [
  { icon: Heart, title: "Our Vision", desc: "To inspire confident homeownership through trust and expertise." },
  { icon: Handshake, title: "Our Mission", desc: "To guide every client toward their ideal property choice." },
  { icon: Shield, title: "Our Motto", desc: "To serve with honesty, care, and lasting dedication." },
];

function AnimatedCounter({ value, label }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-heading text-5xl md:text-6xl text-gold font-semibold mb-2"
      >{value}</motion.p>
      <p className="text-alabaster/40 text-xs tracking-[0.2em] uppercase">{label}</p>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroTextX = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <div className="bg-onyx">
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <img src={HERO_IMG} alt="Luxury Texas estate at dusk" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-onyx/85 via-onyx/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 lg:px-12 max-w-[1440px] mx-auto">
          <motion.div style={{ x: heroTextX }}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
            >
              Conroe & Montgomery County, Texas
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-heading text-6xl md:text-8xl lg:text-[110px] text-alabaster font-semibold leading-none tracking-tight mb-6"
            >
              Guiding You<br />Home
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-alabaster/60 text-lg max-w-xl mb-8"
            >
              Looking for a home that will meet your wants and needs? Golden Cross Realty is here to help you find your ideal home in Conroe, Willis, and across Montgomery County, Texas.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/buy" className="group flex items-center gap-3 bg-gold text-onyx px-8 py-4 hover:bg-gold-light transition-all duration-300 font-medium">
              <span className="text-sm tracking-wider uppercase">Explore Properties</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/sell" className="group flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 hover:bg-white/10 transition-all duration-300">
              <span className="text-alabaster text-sm tracking-wider uppercase">Sell Your Property</span>
              <ArrowRight className="w-4 h-4 text-alabaster/50 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/free-home-evaluation" className="group flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 hover:bg-white/10 transition-all duration-300">
              <span className="text-alabaster text-sm tracking-wider uppercase">Free Evaluation</span>
              <ArrowRight className="w-4 h-4 text-alabaster/50 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro / Trust */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Welcome to Golden Cross Realty</p>
              <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">A Trusted Real Estate Company in Conroe, TX</h2>
              <p className="text-alabaster/50 leading-relaxed mb-4">Golden Cross Realty is a trusted real estate company in Conroe, TX. Our main goal is to assist sellers and buyers in marketing and purchasing property at the right price and on the best terms.</p>
              <p className="text-alabaster/50 leading-relaxed mb-6">We help homeowners find out the value of their house or property across Willis, Montgomery, The Woodlands, and surrounding Texas communities. Ready to find yours?</p>
              <div className="flex flex-wrap gap-6 mb-6">
                {["Top Listed Property", "Simple Online Tour", "24/7 Support"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gold rounded-full" />
                    <span className="text-alabaster/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 text-gold text-sm hover:gap-3 transition-all">
                Click here to get started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-8">
              <p className="text-alabaster/40 text-sm leading-relaxed italic mb-6">"Golden Cross Realty takes pride in connecting clients with properties that truly match their lifestyle and needs. From first-time buyers to seasoned investors, we guide each step with care and local market insight."</p>
              <p className="text-alabaster/40 text-sm leading-relaxed">Our focus is on building long-term relationships rooted in trust, faith-based values, and exceptional results in the Conroe and Montgomery County real estate market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Values</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Rooted in Values, Committed to Your Journey</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/[0.03] border border-white/5 p-10 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{v.title}</h3>
                <p className="text-alabaster/40 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(s => <AnimatedCounter key={s.label} {...s} />)}
        </div>
      </section>

      {/* Property Types */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Homes, Investments & Dreams</p>
            <h2 className="font-heading text-4xl md:text-6xl text-alabaster font-semibold">All Under One Roof</h2>
            <p className="text-alabaster/50 max-w-xl mx-auto mt-4">Discover a place where finding your home in Conroe, TX, growing your investments, and building your dreams all come together seamlessly.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROPERTY_TYPES.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link to={type.path} className="group block">
                  <div className="relative overflow-hidden aspect-[3/4] mb-5">
                    <img src={type.img} alt={type.title} className="w-full h-full object-cover lume-shift" />
                    <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <type.icon className="w-5 h-5 text-gold mb-2" />
                    </div>
                  </div>
                  <h3 className="font-heading text-2xl text-alabaster group-hover:text-gold transition-colors mb-1">{type.title}</h3>
                  <p className="text-alabaster/40 text-sm">{type.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">What We Do</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold">Tailored Real Estate Solutions for You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Property Buying Assistance", desc: "Helping you find and secure your perfect home in Conroe, Willis, or Montgomery County easily. From viewing to closing, we make every step simple and stress-free." },
              { num: "02", title: "Property Selling Services", desc: "Guiding you to sell your property quickly and smartly. We handle marketing, offers, and negotiations to get you the best deal." },
              { num: "03", title: "Investment Advisory", desc: "Offering expert advice to grow your real estate wealth across Montgomery County and surrounding Texas communities. We help you choose the right properties for lasting returns." },
              { num: "04", title: "Property Management", desc: "Managing your properties with care and full transparency. From tenants to maintenance, we take care of every detail for you." },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8"
              >
                <p className="text-gold/50 text-xs mb-4">{s.num}</p>
                <h3 className="font-heading text-xl text-alabaster mb-3">{s.title}</h3>
                <p className="text-alabaster/40 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Buy / Sell Split */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="relative overflow-hidden group">
            <img src={INTERIOR_IMG} alt="Luxury interior" className="w-full h-[500px] object-cover lume-shift" />
            <div className="absolute inset-0 bg-onyx/50 group-hover:bg-onyx/30 transition-all duration-500" />
            <div className="absolute inset-0 flex flex-col justify-end p-10">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">For Buyers</p>
              <h3 className="font-heading text-4xl text-alabaster font-semibold mb-4">Find Your Ideal Home</h3>
              <p className="text-alabaster/60 text-sm mb-6 max-w-md">From first-time buyers to seasoned investors, we guide each step with care and local market insight across Conroe and Montgomery County.</p>
              <Link to="/buy" className="inline-flex items-center gap-2 text-gold text-sm group-hover:gap-3 transition-all">
                Explore Properties <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img src={MARBLE_IMG} alt="Premium materials" className="w-full h-[500px] object-cover lume-shift" />
            <div className="absolute inset-0 bg-onyx/50 group-hover:bg-onyx/30 transition-all duration-500" />
            <div className="absolute inset-0 flex flex-col justify-end p-10">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">For Sellers</p>
              <h3 className="font-heading text-4xl text-alabaster font-semibold mb-4">Sell at the Right Price</h3>
              <p className="text-alabaster/60 text-sm mb-6 max-w-md">We help homeowners find out the value of their property and guide you to sell quickly and smartly with expert marketing and negotiation.</p>
              <Link to="/sell" className="inline-flex items-center gap-2 text-gold text-sm group-hover:gap-3 transition-all">
                Get Your Evaluation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Territory</p>
            <h2 className="font-heading text-4xl md:text-6xl text-alabaster font-semibold">Communities We Serve</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/locations/${loc.toLowerCase().replace(/[\/\s]+/g, "-")}`}
                  className="group flex items-center gap-3 bg-white/[0.03] border border-white/5 p-5 hover:border-gold/30 hover:bg-gold/5 transition-all duration-300"
                >
                  <HomeIcon className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors flex-shrink-0" />
                  <span className="text-alabaster/70 group-hover:text-alabaster text-sm transition-colors">{loc}</span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/locations" className="text-gold text-sm hover:underline">View All Service Areas →</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Client Voices</p>
            <h2 className="font-heading text-4xl md:text-6xl text-alabaster font-semibold">The Golden Cross Experience</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/[0.03] border border-white/5 p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-gold fill-gold" />)}
                </div>
                <p className="text-alabaster/60 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <p className="text-alabaster font-heading text-lg">{t.name}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/testimonials" className="inline-flex items-center gap-2 border border-gold/30 px-8 py-3 text-gold text-sm hover:bg-gold/10 transition-all">
              Read All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Ready to Begin?</p>
          <h2 className="font-heading text-4xl md:text-7xl text-alabaster font-semibold mb-6">Find Your Perfect Property in Conroe, TX</h2>
          <p className="text-alabaster/50 max-w-xl mx-auto mb-10">Your dream home or investment in Montgomery County is just one step away. Let Golden Cross Realty guide you through a seamless real estate experience.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors">Talk to an Agent</Link>
            <Link to="/free-home-evaluation" className="border border-white/20 text-alabaster px-10 py-4 text-sm tracking-wider uppercase hover:border-gold hover:text-gold transition-colors">Free Evaluation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/LocationDetail.jsx`

```jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Home, Trees, ArrowRight, Phone } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-land.png";

const LOCATION_DATA = {
  "conroe": { name: "Conroe", tagline: "The Heart of Montgomery County", desc: "Conroe is the county seat of Montgomery County and one of the fastest-growing cities in Texas. Located along I-45 just north of Houston, it offers a vibrant mix of lakefront living, master-planned communities, and historic charm. From luxury waterfront homes on Lake Conroe to affordable family neighborhoods, Conroe has something for every buyer.", highlights: ["Lake Conroe waterfront properties", "Historic downtown district", "Top-rated school districts", "45 minutes to downtown Houston"] },
  "willis": { name: "Willis", tagline: "Small-Town Charm, Big Potential", desc: "Willis offers a peaceful, small-town lifestyle with easy access to Lake Conroe and Sam Houston National Forest. Known for its affordable housing and growing family communities, Willis is perfect for first-time buyers and those seeking a quieter pace of life.", highlights: ["Affordable housing options", "Lake Conroe access", "Sam Houston National Forest nearby", "Growing community"] },
  "montgomery": { name: "Montgomery", tagline: "History Meets Lakeside Living", desc: "One of the oldest towns in Texas, Montgomery combines rich history with modern waterfront living. Located on the shores of Lake Conroe, it offers everything from luxury lake homes to sprawling ranches in a welcoming community.", highlights: ["Lake Conroe access", "Historic downtown district", "Ranch & acreage properties", "Strong community spirit"] },
  "the-woodlands": { name: "The Woodlands", tagline: "Premier Master-Planned Living", desc: "The Woodlands is consistently ranked among the best places to live in America. This master-planned community offers luxury homes, world-class shopping and dining, excellent schools, and pristine natural surroundings. Whether you're looking for a family home or an executive estate, The Woodlands delivers.", highlights: ["Award-winning master-planned community", "Market Street & The Woodlands Mall", "The Cynthia Woods Mitchell Pavilion", "Top employers & corporate campuses"] },
  "houston": { name: "Houston", tagline: "Energy Capital of the World", desc: "Houston is a dynamic, diverse metropolis offering endless real estate opportunities. From luxury high-rises to suburban family homes, Houston's neighborhoods each have their own unique character and appeal.", highlights: ["World-class medical center", "Diverse neighborhoods", "Cultural arts district", "Major employment hub"] },
  "lake-conroe": { name: "Lake Conroe", tagline: "Waterfront Living at Its Finest", desc: "Lake Conroe offers premium waterfront living just an hour from Houston. With 21,000 acres of water, it's a boater and fisherman's paradise. Waterfront homes range from cozy cabins to sprawling luxury estates.", highlights: ["21,000-acre lake for boating & fishing", "Waterfront & lake-view homes", "Premier golf communities", "Resort-style amenities"] },
};

export default function LocationDetail() {
  const { slug } = useParams();
  const data = LOCATION_DATA[slug] || { name: slug?.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") || "Location", tagline: "Texas Real Estate", desc: "Golden Cross Realty brings deep local expertise to this market, helping buyers and sellers achieve outstanding results. Our team knows the neighborhoods, the pricing trends, and the opportunities that make this area special.", highlights: ["Expert local market knowledge", "Strong buyer demand", "Diverse property types", "Dedicated agent coverage"] };

  return (
    <div className="bg-onyx">
      <PageHero title={`${data.name}, TX`} subtitle={data.tagline} image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Market Overview</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">{data.name} Real Estate</h2>
              <p className="text-alabaster/50 leading-relaxed mb-8">{data.desc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {data.highlights.map(h => (
                  <div key={h} className="flex items-center gap-3 bg-white/[0.03] border border-white/5 p-4">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-alabaster/70 text-sm">{h}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Home, label: "Residential", path: "/buy/residential" },
                  { icon: Trees, label: "Land & Development", path: "/buy/land-development" },
                  { icon: MapPin, label: "All Properties", path: "/buy" },
                ].map(link => (
                  <Link key={link.label} to={link.path} className="group flex items-center gap-3 bg-gold/5 border border-gold/20 p-4 hover:bg-gold/10 transition-all">
                    <link.icon className="w-5 h-5 text-gold" />
                    <span className="text-alabaster text-sm">{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-gold/50 ml-auto group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-white/[0.03] border border-white/5 p-8 sticky top-28">
                <h3 className="font-heading text-2xl text-alabaster mb-4">Interested in {data.name}?</h3>
                <p className="text-alabaster/50 text-sm mb-6">Let our local experts help you find the perfect property in {data.name}.</p>
                <Link to="/contact" className="w-full bg-gold text-onyx py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 font-medium">Talk to an Agent</Link>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <a href="tel:9365370568" className="flex items-center gap-3 text-alabaster/50 hover:text-gold transition-colors text-sm">
                    <Phone className="w-4 h-4" /> (936) 537-0568
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-heading text-2xl text-alabaster">Other Service Areas</h3>
            <Link to="/locations" className="text-gold text-sm hover:underline">View All →</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4">
            {["Conroe", "Willis", "Montgomery", "The Woodlands", "Houston", "Lake Conroe", "Spring", "Magnolia"].filter(l => l.toLowerCase().replace(/\s/g, "-") !== slug).slice(0, 6).map(loc => (
              <Link key={loc} to={`/locations/${loc.toLowerCase().replace(/\s/g, "-")}`} className="flex-shrink-0 bg-white/[0.03] border border-white/5 px-5 py-3 text-alabaster/60 text-sm hover:border-gold/30 hover:text-alabaster transition-all">{loc}</Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Locations.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-land.png";

const LOCATIONS = [
  { name: "Conroe", region: "Montgomery County", desc: "The county seat and heart of Montgomery County. Vibrant lakefront living, historic downtown, and master-planned communities." },
  { name: "Willis", region: "Montgomery County", desc: "Peaceful small-town charm with easy access to Lake Conroe and Sam Houston National Forest. Affordable family communities." },
  { name: "Montgomery", region: "Montgomery County", desc: "Rich Texas history meets modern lakeside living on the shores of Lake Conroe. Luxury lake homes and sprawling ranches." },
  { name: "The Woodlands", region: "Montgomery County", desc: "A premier master-planned community known for luxury living, excellent schools, and world-class amenities." },
  { name: "Houston", region: "Harris County", desc: "The energy capital of the world. Diverse neighborhoods, world-class dining, and endless real estate opportunity." },
  { name: "Spring", region: "Montgomery County", desc: "Thriving suburban community north of Houston with top-rated schools and modern amenities." },
  { name: "Magnolia", region: "Montgomery County", desc: "Charming small-town feel with rural beauty. Equestrian properties and acreage homesites." },
  { name: "Tomball", region: "Harris County", desc: "Small-town Texas spirit with big-city proximity. Excellent schools and family-friendly communities." },
  { name: "Huntsville", region: "Walker County", desc: "Home to Sam Houston State University. Rich in history and natural beauty with investment opportunities." },
  { name: "Lake Conroe", region: "Montgomery County", desc: "Premium waterfront living on 21,000 acres of water. Boating, fishing, and luxury lakefront estates." },
  { name: "New Caney", region: "Montgomery County", desc: "Growing community with affordable housing and easy access to Houston and The Woodlands." },
  { name: "Cleveland", region: "Liberty County", desc: "Rural East Texas charm with affordable properties and a welcoming community atmosphere." },
];

export default function Locations() {
  return (
    <div className="bg-onyx">
      <PageHero title="Service Areas" subtitle="Conroe, Willis, Montgomery, The Woodlands & surrounding Texas communities" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Texas Coverage</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Communities We Serve</h2>
            <p className="text-alabaster/50">Golden Cross Realty proudly serves home buyers, sellers, and investors across Conroe, Willis, Montgomery, The Woodlands, and surrounding Texas real estate markets. Our local expertise ensures you get the best guidance wherever you're looking.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <Link
                  to={`/locations/${loc.name.toLowerCase().replace(/[\/\s]+/g, "-")}`}
                  className="group block bg-white/[0.03] border border-white/5 p-6 hover:border-gold/30 transition-all duration-300 h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold" />
                      <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors">{loc.name}</h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-alabaster/20 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-gold/50 text-xs tracking-wider uppercase mb-2">{loc.region}</p>
                  <p className="text-alabaster/40 text-sm">{loc.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Login.jsx`

```jsx
import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { login, loginWithGoogle } from "@/lib/authService";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn, Mail, Lock, Loader2 } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import GoogleIcon from "@/components/GoogleIcon";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { checkUserAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const redirectTo = searchParams.get("redirect") || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      await checkUserAuth();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err.message || "Google sign-in is not available yet.");
    }
  };

  return (
    <AuthLayout
      icon={LogIn}
      title="Welcome back"
      subtitle="Log in to your account"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="text-primary font-medium hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <Button
        variant="outline"
        className="w-full h-12 text-sm font-medium mb-6"
        onClick={handleGoogle}
      >
        <GoogleIcon className="w-5 h-5 mr-2" />
        Continue with Google
      </Button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-3 text-muted-foreground">or</span>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <Button type="submit" className="w-full h-12 font-medium" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Logging in...
            </>
          ) : (
            "Log in"
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}

```

## `src/pages/MeetTheTeam.jsx`

```jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const TEAM_IMG = "/images/team/golden-cross-team.png";

const TEAM_MEMBERS = [
  { name: "Jonathan Currey", title: "Broker / Owner", phone: "(936) 537-0568", bio: "Jonathan is the heart of Golden Cross Realty. As Broker and Owner, he combines deep local market expertise with a genuine, client-first approach. Clients consistently praise his patience, kindness, and dedication — taking them back to properties multiple times and making every step of the journey simple and stress-free." },
  { name: "Damaris Putman", title: "Realtor® | Greater Houston & Lake Conroe Specialist", phone: "(281) 900-6425", bio: "Damaris specializes in the Greater Houston and Lake Conroe markets. Her attention to detail and commitment to listening to her clients' needs make her a trusted advisor for buyers and sellers across the region." },
  { name: "Roberto Berroteran", title: "Realtor® | New Construction & Investment Specialist", phone: "(832) 807-3140", bio: "Roberto brings expertise in new construction and investment properties. He helps clients identify opportunities, analyze ROI, and make confident decisions for both short-term and long-term investment goals." },
];

export default function MeetTheTeam() {
  return (
    <div className="bg-onyx">
      <PageHero title="Our Team" subtitle="Faith-driven Realtors® dedicated to serving families across Montgomery, Harris, and surrounding counties" image={TEAM_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our People</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Strength in Our People</h2>
            <p className="text-alabaster/50 leading-relaxed">At Golden Cross Realty, our strength lies in our people — a team of passionate, faith-driven Realtors® dedicated to serving families across Montgomery, Harris, and surrounding counties. Guided by honesty, integrity, and a genuine desire to help others, we combine local expertise with heartfelt service to make every real estate experience smooth, meaningful, and successful.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] bg-white/[0.03] border border-white/5 mb-4 overflow-hidden flex items-center justify-center relative">
                  <div className="text-center p-6">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                      <span className="font-heading text-3xl text-gold">{member.name.split(" ").map(n => n[0]).join("")}</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-onyx/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6">
                    <p className="text-alabaster/60 text-sm leading-relaxed mb-6 text-center">{member.bio}</p>
                    <a href={`tel:${member.phone.replace(/[^\d]/g, "")}`} className="flex items-center gap-2 text-gold text-sm">
                      <Phone className="w-4 h-4" /> {member.phone}
                    </a>
                  </div>
                </div>
                <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors">{member.name}</h3>
                <p className="text-gold/60 text-xs tracking-wider uppercase mt-1">{member.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Ready to Work With Us?</h2>
          <p className="text-alabaster/50 max-w-lg mx-auto mb-10">Whether you're buying, selling, or investing — let's start the conversation.</p>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Talk to an Agent</Link>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/MortgageCalculator.jsx`

```jsx
import React, { useState, useMemo } from "react";
import { Calculator, DollarSign, Percent, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/feature-marble.png";

export default function MortgageCalculator() {
  const [price, setPrice] = useState(350000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const monthly = useMemo(() => {
    const principal = price * (1 - down / 100);
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    if (monthlyRate === 0) return principal / n;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  }, [price, down, rate, years]);

  const totalPaid = monthly * years * 12;
  const totalInterest = totalPaid - price * (1 - down / 100);

  return (
    <div className="bg-onyx">
      <PageHero title="Mortgage Calculator" subtitle="Estimate your monthly payments and understand your buying power" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Calculate</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Your Numbers</h2>

              <div className="space-y-8">
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <DollarSign className="w-3 h-3" /> Home Price
                  </label>
                  <input type="range" min={50000} max={5000000} step={10000} value={price} onChange={e => setPrice(+e.target.value)} className="w-full accent-gold" />
                  <p className="text-alabaster font-heading text-2xl mt-2">${price.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <Percent className="w-3 h-3" /> Down Payment
                  </label>
                  <input type="range" min={0} max={50} step={1} value={down} onChange={e => setDown(+e.target.value)} className="w-full accent-gold" />
                  <p className="text-alabaster font-heading text-2xl mt-2">{down}% — ${(price * down / 100).toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <Percent className="w-3 h-3" /> Interest Rate
                  </label>
                  <input type="range" min={1} max={12} step={0.1} value={rate} onChange={e => setRate(+e.target.value)} className="w-full accent-gold" />
                  <p className="text-alabaster font-heading text-2xl mt-2">{rate.toFixed(1)}%</p>
                </div>
                <div>
                  <label className="text-alabaster/40 text-xs tracking-wider uppercase mb-3 flex items-center gap-2 block">
                    <Clock className="w-3 h-3" /> Loan Term
                  </label>
                  <div className="flex gap-3">
                    {[15, 20, 30].map(y => (
                      <button key={y} onClick={() => setYears(y)} className={`px-6 py-3 text-sm border transition-all ${years === y ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-alabaster/40"}`}>{y} Years</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white/[0.03] border border-white/5 p-10 sticky top-28">
                <p className="text-gold text-xs tracking-[0.3em] uppercase mb-6">Estimated Payment</p>
                <p className="font-heading text-6xl text-alabaster font-semibold mb-2">${Math.round(monthly).toLocaleString()}</p>
                <p className="text-alabaster/40 text-sm mb-10">per month</p>

                <div className="space-y-4 mb-10">
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-alabaster/50 text-sm">Loan Amount</span>
                    <span className="text-alabaster">${(price * (1 - down / 100)).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-alabaster/50 text-sm">Total Interest</span>
                    <span className="text-alabaster">${Math.round(totalInterest).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-alabaster/50 text-sm">Total Cost</span>
                    <span className="text-alabaster">${Math.round(totalPaid).toLocaleString()}</span>
                  </div>
                </div>

                <Link to="/contact" className="w-full bg-gold text-onyx py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 font-medium">
                  <Calculator className="w-4 h-4" /> Talk to an Agent
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/PartneredBuilders.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, Home, Trees, Building } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-residential.png";

const BUILDERS = [
  { name: "Hill Country Homes", specialty: "Custom Luxury Homes", desc: "Award-winning custom builder specializing in modern farmhouse and contemporary designs across Conroe and The Woodlands." },
  { name: "Texas Heritage Builders", specialty: "Ranch Style Properties", desc: "Building authentic Texas ranch homes and country estates with a focus on quality craftsmanship and natural materials." },
  { name: "Meridian Custom Homes", specialty: "Modern Architecture", desc: "Innovative designs with smart home technology, energy efficiency, and contemporary aesthetics for the modern Texas family." },
  { name: "Lakeview Development", specialty: "Waterfront Properties", desc: "Specialists in lakefront homes on Lake Conroe, featuring premium finishes and stunning water views." },
  { name: "Lone Star Estates", specialty: "Master-Planned Communities", desc: "Creating vibrant communities with amenity-rich neighborhoods, family-friendly design, and long-term value." },
  { name: "Oakwood Custom Builders", specialty: "Eco-Friendly Homes", desc: "Sustainable building practices, energy-efficient design, and premium materials for environmentally conscious buyers." },
];

export default function PartneredBuilders() {
  return (
    <div className="bg-onyx">
      <PageHero title="Our Partnered Builders" subtitle="Trusted partners who share our standard of excellence" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Builder Network</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Build Your Dream</h2>
            <p className="text-alabaster/50 leading-relaxed">We've partnered with the finest builders in Montgomery County to give our clients exclusive access to new construction opportunities. Each builder in our network has been vetted for quality, reliability, and client satisfaction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUILDERS.map((builder, i) => (
              <motion.div
                key={builder.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/5 p-8 hover:border-gold/30 transition-all"
              >
                <Building2 className="w-8 h-8 text-gold mb-4" />
                <h3 className="font-heading text-xl text-alabaster mb-1">{builder.name}</h3>
                <p className="text-gold/60 text-xs tracking-wider uppercase mb-4">{builder.specialty}</p>
                <p className="text-alabaster/40 text-sm">{builder.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Explore New Construction</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/PrivacyPolicy.jsx`

```jsx
import React from "react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/feature-marble.png";

export default function PrivacyPolicy() {
  return (
    <div className="bg-onyx">
      <PageHero title="Privacy Policy" subtitle="How we protect your information" image={HERO_IMG} />
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="prose prose-invert prose-sm max-w-none space-y-6">
            <p className="text-alabaster/50 leading-relaxed">Golden Cross Realty ("we," "us") is committed to protecting your privacy. We respect your privacy — your details will never be sold or shared. This Privacy Policy describes how we collect, use, and protect your personal information.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Information We Collect</h3>
            <p className="text-alabaster/50 leading-relaxed">We collect information you provide directly, including your name, email address, phone number, property address, and any messages you send through our contact forms.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">How We Use Your Information</h3>
            <p className="text-alabaster/50 leading-relaxed">We use your information to respond to your inquiry and send you updates by email, SMS, or phone about our services and offers. You may unsubscribe at any time.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Contact</h3>
            <p className="text-alabaster/50 leading-relaxed">For questions about this Privacy Policy, contact us at Broker@GoldenCrossRealty.com or (936) 537-0568.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/PropertyType.jsx`

```jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Home, Building2, Trees, Crown } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const TYPE_DATA = {
  "residential": {
    title: "Residential Properties",
    subtitle: "Houses, villas, apartments, condos, townhouses & luxury estates",
    icon: Home,
    hero: "/images/properties/property-residential.png",
    desc: "Perfect for families, individuals, or investors looking for high-quality homes in prime locations across Conroe, Willis, and Montgomery County. From cozy starter homes to luxury estates, Golden Cross Realty connects you with properties that truly match your lifestyle and needs.",
    features: ["Houses & villas", "Apartments & condos", "Townhouses", "Luxury estates", "Lakefront & golf course homes", "First-time buyer programs"],
  },
  "commercial": {
    title: "Commercial Properties",
    subtitle: "Office spaces, retail, hotels, warehouses & industrial",
    icon: Building2,
    hero: "/images/properties/property-commercial.png",
    desc: "Strategically located commercial spaces across Montgomery County are designed to boost your business potential. Whether you're expanding operations, investing in retail, or seeking industrial space, our team helps you find the right commercial property for your goals.",
    features: ["Office spaces", "Retail shops & malls", "Hotels & resorts", "Warehouses & industrial spaces", "Mixed-use properties", "Investment opportunities"],
  },
  "land-development": {
    title: "Land & Development",
    subtitle: "Residential, commercial, agricultural & mixed-use land",
    icon: Trees,
    hero: "/images/properties/property-land.png",
    desc: "A great choice for real estate investors or developers looking to build from scratch in Conroe, Willis, and The Woodlands, TX. We help you find the right parcel — from residential building lots to large agricultural tracts — and guide you through zoning, utilities, and development requirements.",
    features: ["Residential land", "Commercial land", "Agricultural land", "Mixed-use development", "Acreage tracts", "Builder connections"],
  },
  "luxury": {
    title: "Luxury Estates",
    subtitle: "Premium waterfront and custom-built estate properties",
    icon: Crown,
    hero: "/images/properties/property-luxury.png",
    desc: "Golden Cross Realty's luxury division curates the finest properties Texas has to offer. From waterfront mansions on Lake Conroe to sprawling estates in The Woodlands, our specialists understand the nuances of high-value transactions and connect discerning buyers with properties that match their lifestyle.",
    features: ["Waterfront mansions and estates", "Custom architectural masterpieces", "Gated community properties", "Executive homes with premium finishes", "Lake Conroe waterfront", "Private retreats and compounds"],
  },
};

export default function PropertyType() {
  const { type } = useParams();
  const data = TYPE_DATA[type] || TYPE_DATA["residential"];
  const Icon = data.icon;

  return (
    <div className="bg-onyx">
      <PageHero title={data.title} subtitle={data.subtitle} image={data.hero} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Icon className="w-6 h-6 text-gold" />
                <p className="text-gold text-xs tracking-[0.3em] uppercase">Property Overview</p>
              </div>
              <p className="text-alabaster/50 leading-relaxed text-lg mb-10">{data.desc}</p>

              <h3 className="font-heading text-2xl text-alabaster mb-6">What We Offer</h3>
              <div className="space-y-3 mb-12">
                {data.features.map(f => (
                  <div key={f} className="flex items-center gap-3 bg-white/[0.03] border border-white/5 p-4">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-alabaster/70 text-sm">{f}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(TYPE_DATA).filter(([k]) => k !== type).map(([key, d]) => (
                  <Link key={key} to={`/buy/${key}`} className="group bg-white/[0.03] border border-white/5 p-4 text-center hover:border-gold/30 transition-all">
                    <d.icon className="w-5 h-5 text-gold/50 mx-auto mb-2" />
                    <p className="text-alabaster/60 text-xs group-hover:text-alabaster transition-colors">{d.title.replace(" Properties", "").replace(" Estates", "").replace(" & Development", "")}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-white/[0.03] border border-white/5 p-8 sticky top-28">
                <h3 className="font-heading text-2xl text-alabaster mb-4">Find Your {data.title.replace(" Properties", "").replace(" Estates", "").replace(" & Development", "")} Property</h3>
                <p className="text-alabaster/50 text-sm mb-6">Let our specialists match you with the perfect property.</p>
                <Link to="/contact" className="w-full bg-gold text-onyx py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors flex items-center justify-center gap-2 mb-4 font-medium">Talk to an Agent</Link>
                <Link to="/buy" className="w-full border border-white/10 text-alabaster py-3 text-sm tracking-wider uppercase hover:border-gold transition-colors flex items-center justify-center gap-2">Browse All Properties</Link>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <a href="tel:9365370568" className="flex items-center gap-3 text-alabaster/50 hover:text-gold transition-colors text-sm">
                    <Phone className="w-4 h-4" /> (936) 537-0568
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Register.jsx`

```jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register, verifyOtp, resendOtp, loginWithGoogle } from "@/lib/authService";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, Mail, Lock, Loader2 } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import AuthLayout from "@/components/AuthLayout";
import GoogleIcon from "@/components/GoogleIcon";
import { toast } from "@/components/ui/use-toast";

export default function Register() {
  const navigate = useNavigate();
  const { checkUserAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await register({ email, password });
      setShowOtp(true);
      toast({
        title: "Verification code created",
        description: "Use code 000000 for this local placeholder flow.",
      });
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    setError("");
    setLoading(true);
    try {
      await verifyOtp({ email, otpCode });
      await checkUserAuth();
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      await resendOtp(email);
      toast({
        title: "Code ready",
        description: "Use code 000000 for this local placeholder flow.",
      });
    } catch (err) {
      setError(err.message || "Failed to resend code");
    }
  };

  const handleGoogle = async () => {
    setError("");
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err.message || "Google sign-in is not available yet.");
    }
  };

  if (showOtp) {
    return (
      <AuthLayout
        icon={Mail}
        title="Verify your email"
        subtitle={`Enter the local code for ${email}`}
      >
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
            {error}
          </div>
        )}
        <p className="text-center text-sm text-muted-foreground mb-4">
          Temporary local verification code: <span className="font-semibold text-foreground">000000</span>
        </p>
        <div className="flex justify-center mb-6">
          <InputOTP
            maxLength={6}
            value={otpCode}
            onChange={setOtpCode}
            autoFocus
            autoComplete="one-time-code"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <Button
          className="w-full h-12 font-medium"
          onClick={handleVerify}
          disabled={loading || otpCode.length < 6}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Verifying...
            </>
          ) : (
            "Verify"
          )}
        </Button>
        <p className="text-center text-sm text-muted-foreground mt-4">
          Need the code again?{" "}
          <button onClick={handleResend} className="text-primary font-medium hover:underline">
            Resend
          </button>
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={UserPlus}
      title="Create your account"
      subtitle="Sign up to get started"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <Button
        variant="outline"
        className="w-full h-12 text-sm font-medium mb-6"
        onClick={handleGoogle}
      >
        <GoogleIcon className="w-5 h-5 mr-2" />
        Continue with Google
      </Button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-3 text-muted-foreground">or</span>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <Button type="submit" className="w-full h-12 font-medium" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}

```

## `src/pages/ResetPassword.jsx`

```jsx
import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword } from "@/lib/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Loader2, AlertTriangle } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await resetPassword({ resetToken, newPassword });
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  if (!resetToken) {
    return (
      <AuthLayout
        icon={AlertTriangle}
        title="Invalid reset link"
        subtitle="This password reset link is missing or invalid"
        footer={
          <Link to="/forgot-password" className="text-primary font-medium hover:underline">
            Request a new link
          </Link>
        }
      >
        <p className="text-sm text-foreground text-center">
          The link you used appears to be incomplete. Please request a new password reset email.
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={Lock}
      title="New password"
      subtitle="Enter your new password below"
    >
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="password">New Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              autoFocus
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirm">Confirm Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 h-12"
              required
            />
          </div>
        </div>
        <Button type="submit" className="w-full h-12 font-medium" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Resetting...
            </>
          ) : (
            "Reset password"
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}

```

## `src/pages/Resources.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Calculator, FileText, Newspaper, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/feature-marble.png";

const RESOURCES = [
  { icon: BookOpen, title: "Buyer's Guide", desc: "Our Buyer's Guide walks you through each phase — from securing financing and exploring listings to making an offer and preparing for closing day.", path: "/resources/buyers-guide" },
  { icon: FileText, title: "Seller's Guide", desc: "Our Seller's Guide covers everything from pricing strategy and home prep to marketing, showings, and negotiation. Get the most out of your sale.", path: "/resources/sellers-guide" },
  { icon: Calculator, title: "Mortgage Calculator", desc: "Estimate your monthly payments, explore interest rate scenarios, and understand your buying power before you start house hunting.", path: "/resources/mortgage-calculator" },
  { icon: Newspaper, title: "Blog", desc: "Stay informed with market updates, real estate tips, community insights, and expert advice from the Golden Cross Realty team.", path: "/blog" },
];

export default function Resources() {
  return (
    <div className="bg-onyx">
      <PageHero title="Resources" subtitle="Tools, Tips & Expert Insights — All in One Place" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Knowledge Center</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Equip Yourself</h2>
            <p className="text-alabaster/50">Knowledge is power and we're here to equip you. Explore our growing library of guides and tools to navigate every step of the real estate journey with confidence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESOURCES.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={r.path} className="group block bg-white/[0.03] border border-white/5 p-10 hover:border-gold/30 transition-all h-full">
                  <r.icon className="w-8 h-8 text-gold mb-6" />
                  <h3 className="font-heading text-2xl text-alabaster group-hover:text-gold transition-colors mb-4">{r.title}</h3>
                  <p className="text-alabaster/40 text-sm leading-relaxed mb-6">{r.desc}</p>
                  <span className="inline-flex items-center gap-2 text-gold text-sm">
                    Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Sell.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/interior-feature.png";

const SELL_LINKS = [
  { title: "Why List With Us", desc: "Discover what makes Golden Cross Realty the trusted choice for sellers.", path: "/why-list-with-us", img: "/images/golden-cross/feature-marble.png" },
  { title: "Free Home Evaluation", desc: "Find out the value of your house or property — free, no obligation.", path: "/free-home-evaluation", img: "/images/properties/property-residential.png" },
  { title: "Sold Properties", desc: "See our recent successful closings across Montgomery County.", path: "/sold-properties", img: "/images/properties/property-commercial.png" },
];

export default function Sell() {
  return (
    <div className="bg-onyx">
      <PageHero title="Sell Your Property" subtitle="We guide you to sell quickly and smartly — at the right price, on the best terms." image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Selling Services</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Sell at the Right Price</h2>
            <p className="text-alabaster/50 leading-relaxed">Golden Cross Realty helps homeowners sell their property at the right price and on the best terms. We handle everything from pricing and marketing to negotiations, ensuring your property sells fast and at the best possible value.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELL_LINKS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={item.path} className="group block">
                  <div className="relative overflow-hidden aspect-[4/3] mb-4">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover lume-shift" />
                    <div className="absolute inset-0 bg-onyx/30 group-hover:bg-onyx/10 transition-all" />
                  </div>
                  <h3 className="font-heading text-xl text-alabaster group-hover:text-gold transition-colors mb-1">{item.title}</h3>
                  <p className="text-alabaster/40 text-sm">{item.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Approach</p>
              <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Marketing & Negotiation Done Right</h2>
              <p className="text-alabaster/50 mb-8 leading-relaxed">We handle marketing, offers, and negotiations to get you the best deal. Our local expertise in Conroe and Montgomery County ensures your property is positioned to attract the right buyers quickly.</p>
              <ul className="space-y-4 mb-8">
                {[
                  "Accurate, market-driven property valuation",
                  "Professional marketing and broad listing exposure",
                  "Expert offer evaluation and negotiation",
                  "Full paperwork handling for a stress-free process",
                  "Trusted, transparent communication throughout",
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-alabaster/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/free-home-evaluation" className="bg-gold text-onyx px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Get Free Evaluation</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">15+</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Years Experience</p>
              </div>
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">500+</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Properties Sold</p>
              </div>
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">5★</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Client Reviews</p>
              </div>
              <div className="bg-white/[0.03] border border-white/5 p-8 text-center">
                <p className="font-heading text-4xl text-gold font-semibold">100%</p>
                <p className="text-alabaster/40 text-xs tracking-wider uppercase mt-2">Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/SellersGuide.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3, Camera, Megaphone, FileText, Handshake, CheckCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/feature-marble.png";

const STEPS = [
  { icon: BarChart3, title: "Market Analysis & Pricing", desc: "We provide a comprehensive comparative market analysis to determine the optimal listing price. Strategic pricing is the single most important factor in selling your property quickly and for top dollar." },
  { icon: Camera, title: "Staging & Photography", desc: "Professional staging consultation and high-end photography ensure your property makes the strongest possible first impression online and in person." },
  { icon: Megaphone, title: "Marketing & Exposure", desc: "Your property is listed across multiple platforms and promoted through targeted marketing campaigns to maximize visibility and attract qualified buyers." },
  { icon: FileText, title: "Showings & Open Houses", desc: "We manage all showing requests and host strategic open houses. Our goal is maximum exposure with minimum disruption to your life." },
  { icon: Handshake, title: "Offers & Negotiation", desc: "When offers come in, we analyze each one for strength, terms, and contingencies. Our expert negotiation ensures you get the best possible price and most favorable terms." },
  { icon: CheckCircle, title: "Closing & Beyond", desc: "We handle all the legal and financial paperwork so you can enjoy a smooth, stress-free process. Our transaction team ensures nothing falls through the cracks." },
];

export default function SellersGuide() {
  return (
    <div className="bg-onyx">
      <PageHero title="Seller's Guide" subtitle="Your complete guide to selling property in Texas" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Process</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Selling Made Simple</h2>
            <p className="text-alabaster/50 leading-relaxed">Thinking about selling? Golden Cross Realty guides you to sell your property quickly and smartly. We handle everything from pricing and marketing to negotiations, ensuring your property sells fast and at the best possible value.</p>
          </div>

          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 bg-white/[0.03] border border-white/5 p-8"
              >
                <div className="flex-shrink-0 w-16 h-16 border border-gold/30 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold/50 text-xs mb-1">Step {i + 1}</p>
                  <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                  <p className="text-alabaster/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/free-home-evaluation" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Get Your Free Evaluation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/SoldProperties.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Bed, Bath, Maximize } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-residential.png";

const SOLD = [
  { address: "11330 Meadow Ln", city: "Willis", price: "$598,000", beds: 4, baths: "3.5", sqft: "2,944", desc: "Craftsman-style home on 1.4 fenced acres, offering privacy, charm, and convenient access to nearby amenities.", img: "/images/properties/property-residential.png" },
  { address: "127 Harley Drive", city: "Montgomery", price: "$720,000", beds: 5, baths: "3.5", sqft: "3,198", desc: "Charming home in a quiet neighborhood near Lake Conroe. Perfect for families or anyone seeking a relaxed lifestyle.", img: "/images/properties/property-luxury.png" },
  { address: "207 Wroxton Dr", city: "Conroe", price: "$460,000", beds: 3, baths: "2.5", sqft: "2,413", desc: "Mid-century modern custom home with updated kitchen. Includes fruit trees, 27KW generator, workshop, and no HOA.", img: "/images/golden-cross/hero-home.png" },
  { address: "4444 Victory Dr", city: "Houston", price: "Sold", beds: 2, baths: "2", sqft: "1,249", desc: "Thoughtfully remodelled condo in a quiet, gated community just 5 miles from Loop 610.", img: "/images/properties/property-commercial.png" },
  { address: "17888 Nonesuch Rd", city: "Conroe", price: "Sold", beds: 4, baths: "2.5", sqft: "2,280", desc: "Beautifully crafted Mediterranean/Spanish-style custom home set on unrestricted lot with no HOA.", img: "/images/golden-cross/interior-feature.png" },
  { address: "7710 Timber Ridge Ct", city: "Spring", price: "Sold", beds: 4, baths: "3", sqft: "2,900", desc: "Beautiful family home in a desirable Spring neighborhood with excellent schools.", img: "/images/golden-cross/feature-marble.png" },
];

export default function SoldProperties() {
  return (
    <div className="bg-onyx">
      <PageHero title="Sold Properties" subtitle="Our track record of successful closings across Montgomery County" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Recent Closings</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-4">Successfully Sold</h2>
            <p className="text-alabaster/50 max-w-xl mx-auto">Every closed property represents a family who trusted Golden Cross Realty to guide them home. Here's a selection of our recent success stories.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLD.map((prop, i) => (
              <motion.div
                key={prop.address}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden aspect-[4/3] mb-4">
                  <img src={prop.img} alt={prop.address} className="w-full h-full object-cover lume-shift" />
                  <div className="absolute top-4 left-4 bg-gold text-onyx px-3 py-1 text-xs font-bold tracking-wider uppercase flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Sold
                  </div>
                </div>
                <p className="font-heading text-xl text-gold mb-1">{prop.price}</p>
                <p className="text-alabaster mb-1">{prop.address}</p>
                <p className="text-alabaster/40 text-sm flex items-center gap-1 mb-2"><MapPin className="w-3 h-3" /> {prop.city}, TX</p>
                <p className="text-alabaster/50 text-xs mb-3">{prop.desc}</p>
                <div className="flex gap-4 text-alabaster/30 text-xs">
                  <span className="flex items-center gap-1"><Bed className="w-3 h-3" /> {prop.beds} Beds</span>
                  <span className="flex items-center gap-1"><Bath className="w-3 h-3" /> {prop.baths} Baths</span>
                  <span className="flex items-center gap-1"><Maximize className="w-3 h-3" /> {prop.sqft} sqft</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">List Your Property</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Terms.jsx`

```jsx
import React from "react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/feature-marble.png";

export default function Terms() {
  return (
    <div className="bg-onyx">
      <PageHero title="Terms of Service" subtitle="Please review our terms and conditions" image={HERO_IMG} />
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="prose prose-invert prose-sm max-w-none space-y-6">
            <p className="text-alabaster/50 leading-relaxed">By accessing and using the Golden Cross Realty website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Use of Website</h3>
            <p className="text-alabaster/50 leading-relaxed">This website is provided for informational purposes regarding real estate services offered by Golden Cross Realty. All content, including text, images, and property information, is owned by or licensed to Golden Cross Realty.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Disclaimer</h3>
            <p className="text-alabaster/50 leading-relaxed">Property information is believed to be accurate but is not guaranteed. All properties are subject to prior sale, change, or withdrawal. Golden Cross Realty is not responsible for typographical errors or omissions.</p>
            <h3 className="font-heading text-2xl text-alabaster mt-10">Contact</h3>
            <p className="text-alabaster/50 leading-relaxed">For questions about these Terms, contact us at Broker@GoldenCrossRealty.com or (936) 537-0568.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/Testimonials.jsx`

```jsx
import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/golden-cross/interior-feature.png";

const REVIEWS = [
  { name: "Inda Roberts", text: "Jonathan is the best! From start to finish, he made the process super simple and easy! I highly recommend and would use him and his team again and again! 5 stars! He took me back to the house several times so I could decide on the right paint color and take more measurements. If you want someone who is kind, patient, funny and genuine — you've found him!" },
  { name: "Jessica", text: "Knowledgeable, efficient, very good listener to deliver what we wanted on our checklist. We enjoyed working with Jonathan and he helped deliver our new forever home in Walden." },
  { name: "Rick", text: "I recently used Golden Cross Realty and successfully purchased property on Lake Conroe. As an out of state client, communication was extremely important, and Jonathan Currey was very timely in keeping information flowing. He was instrumental in quickly closing the deal, and treated me fairly throughout the whole process. I would highly recommend Golden Cross Realty, and Jonathan Currey in particular." },
  { name: "Sarah M.", text: "Working with Golden Cross Realty was a blessing. They understood exactly what our family needed and found us the perfect home in Montgomery. The process was smooth from start to finish." },
  { name: "David & Lisa T.", text: "As first-time homebuyers, we were nervous about everything. The team walked us through each step with patience and clarity. We couldn't be happier with our new home in Willis." },
  { name: "Michael R.", text: "Sold our property in Conroe in record time. The marketing was professional and the negotiation skills were top-notch. We got above asking price thanks to their strategy." },
  { name: "Amanda F.", text: "Jonathan and his team went above and beyond to help us find the perfect ranch property. Their knowledge of the local market is unmatched. We couldn't be happier." },
  { name: "Robert & Maria G.", text: "From listing to closing, Golden Cross Realty delivered on every promise. Their staging recommendations and pricing strategy were spot on. Exceeded our expectations." },
  { name: "Christopher B.", text: "Golden Cross Realty stands head and shoulders above the rest. Their market insight, negotiation skills, and genuine care for clients set them apart. Highly recommended." },
];

export default function Testimonials() {
  return (
    <div className="bg-onyx">
      <PageHero title="Testimonials" subtitle="Real stories from clients we've guided home" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">5-Star Reviews</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-4">The Golden Cross Experience</h2>
            <p className="text-alabaster/50 max-w-2xl mx-auto">We combine local expertise, trusted guidance, and personalized service to make your real estate journey simple and successful. Here's what our clients have to say.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="break-inside-avoid bg-white/[0.03] border border-white/5 p-8"
              >
                <Quote className="w-6 h-6 text-gold/30 mb-4" />
                <p className="text-alabaster/60 text-sm leading-relaxed mb-6">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <p className="font-heading text-lg text-alabaster">{review.name}</p>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 text-gold fill-gold" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Ready to Write Your Own Success Story?</h2>
          <Link to="/contact" className="bg-gold text-onyx px-10 py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block">Talk to an Agent</Link>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/TradeInProgram.jsx`

```jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Key, RefreshCw, Shield, CheckCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-luxury.png";

const STEPS = [
  { icon: Home, title: "Get Your Home Valued", desc: "We provide a comprehensive market analysis of your current property to establish its value." },
  { icon: Key, title: "Find Your Dream Home", desc: "Start shopping for your new home with confidence, knowing your current property's worth." },
  { icon: RefreshCw, title: "Seamless Transition", desc: "Buy your new home before selling your current one. No temporary housing, no stress." },
  { icon: Shield, title: "Guided Every Step", desc: "Our team manages both transactions simultaneously for a smooth, stress-free experience." },
];

export default function TradeInProgram() {
  return (
    <div className="bg-onyx">
      <PageHero title="Trade In Program" subtitle="Buy your new home before selling your current one" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Bridge</p>
            <h2 className="font-heading text-4xl md:text-5xl text-alabaster font-semibold mb-6">Move Forward, Not Sideways</h2>
            <p className="text-alabaster/50 leading-relaxed">The traditional buy-sell dilemma — needing to sell before you can buy — stops families from making their next move. Our Trade-In Program eliminates that barrier. Buy your dream home first, then sell your current one on your terms, with zero overlap stress.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <p className="text-gold/50 text-xs mb-2">Step 0{i + 1}</p>
                <h3 className="font-heading text-2xl text-alabaster mb-3">{step.title}</h3>
                <p className="text-alabaster/40 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="font-heading text-3xl text-alabaster font-semibold mb-6">Benefits at a Glance</h3>
              <ul className="space-y-4">
                {[
                  "No need to move twice or find temporary housing",
                  "Make a stronger, non-contingent offer on your new home",
                  "Avoid the stress of selling under pressure",
                  "Dedicated team manages both transactions simultaneously",
                  "Guided with honesty, care, and lasting dedication",
                ].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-alabaster/60 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-10 text-center">
              <h3 className="font-heading text-3xl text-alabaster mb-4">Ready to Trade Up?</h3>
              <p className="text-alabaster/50 text-sm mb-8">Let's discuss how the Trade-In Program can work for your situation.</p>
              <Link to="/contact" className="bg-gold text-onyx px-8 py-3 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors inline-block font-medium">Talk to an Agent</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `src/pages/WhyListWithUs.jsx`

```jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, Camera, Globe, Users, BarChart3, Award, Heart, Send } from "lucide-react";
import { saveHomeEvaluation } from "@/lib/localSubmissions";
import PageHero from "@/components/layout/PageHero";

const HERO_IMG = "/images/properties/property-residential.png";

const BENEFITS = [
  { icon: TrendingUp, title: "Right Price, Best Terms", desc: "We assist sellers in marketing and purchasing property at the right price and on the best terms." },
  { icon: Camera, title: "Professional Marketing", desc: "High-end photography and broad listing exposure to attract qualified, motivated buyers." },
  { icon: Globe, title: "Maximum Exposure", desc: "Your property listed across multiple platforms with targeted marketing campaigns." },
  { icon: Users, title: "Dedicated Team", desc: "A passionate, faith-driven team committed to serving your family with honesty and care." },
  { icon: BarChart3, title: "Local Market Expertise", desc: "Deep knowledge of Conroe, Willis, Montgomery, and The Woodlands real estate markets." },
  { icon: Heart, title: "Trust & Integrity", desc: "Building long-term relationships rooted in trust, faith-based values, and exceptional results." },
];

export default function WhyListWithUs() {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", phone: "", address: "", property_type: "House" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await saveHomeEvaluation({ ...form, source_page: "Why List With Us" });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-onyx">
      <PageHero title="Why List With Us" subtitle="Discover what makes Golden Cross Realty the trusted choice for sellers" image={HERO_IMG} />

      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Free Evaluation</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-6">Get Your Personalized Property Evaluation</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gold/10 border border-gold/30 p-10 text-center">
                  <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-alabaster mb-2">Request Received</h3>
                  <p className="text-alabaster/50">We'll deliver your personalized evaluation soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="First Name *" value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                    <input required placeholder="Last Name *" value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} className="bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  </div>
                  <input required type="email" placeholder="Email *" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <input required placeholder="Property Address *" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none" />
                  <select value={form.property_type} onChange={e => setForm({...form, property_type: e.target.value})} className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-alabaster text-sm focus:border-gold outline-none">
                    {["House", "Apartment", "Condo", "Land", "Farm & Ranch"].map(t => <option key={t} value={t} className="bg-onyx">{t}</option>)}
                  </select>
                  <p className="text-alabaster/20 text-xs">By submitting this form, you agree that Golden Cross Realty may use your information to respond to your inquiry.</p>
                  <button type="submit" disabled={submitting} className="w-full bg-gold text-onyx py-4 text-sm tracking-wider uppercase hover:bg-gold-light transition-colors disabled:opacity-50 font-medium">
                    {submitting ? "Submitting..." : "Get My Evaluation"}
                  </button>
                </form>
              )}
            </div>

            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">The Golden Cross Difference</p>
              <h2 className="font-heading text-4xl text-alabaster font-semibold mb-8">Why Sellers Choose Us</h2>
              <p className="text-alabaster/50 mb-8 leading-relaxed">Golden Cross Realty helps homeowners find out the value of their property and guides you to sell quickly and smartly. We handle everything from pricing and marketing to negotiations, ensuring your property sells fast and at the best possible value.</p>
              <div className="space-y-6">
                {BENEFITS.map(b => (
                  <div key={b.title} className="flex gap-4">
                    <b.icon className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-alabaster font-heading text-lg mb-1">{b.title}</h4>
                      <p className="text-alabaster/40 text-sm">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## `README.md`

```markdown
# Golden Cross Realty

Frontend website for Golden Cross Realty built with React, Vite, Tailwind CSS, and React Router.

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Image Assets

The site now uses local public image paths under `public/images`.

Current paths to fill:

- `public/images/golden-cross/hero-home.png`
- `public/images/golden-cross/interior-feature.png`
- `public/images/golden-cross/feature-marble.png`
- `public/images/properties/property-residential.png`
- `public/images/properties/property-commercial.png`
- `public/images/properties/property-land.png`
- `public/images/properties/property-luxury.png`
- `public/images/team/golden-cross-team.png`

In React components, those files are referenced as `/images/...`.

## Forms and Login

Contact and home evaluation submissions are currently saved to local browser storage by `src/lib/localSubmissions.js`.

The login, registration, forgot password, and reset password pages remain in place with a local placeholder implementation in `src/lib/authService.js`. Replace that file with the final authentication provider when production security is added.

```

## `AGENTS.md`

```markdown
# Project Notes

This repository is a user-owned Golden Cross Realty frontend. Keep changes focused, preserve existing pages and navigation, and avoid deleting features unless specifically requested.

## Development

- Use `npm run dev` for local development.
- Use `npm run build` before deployment checks.
- Image assets should live under `public/images` and be referenced with `/images/...` paths from React components.
- Contact and evaluation forms currently use local browser storage until a production backend is connected.
- Auth pages currently use a local placeholder service until production authentication is connected.

```

## `public/images/IMAGE_PATHS_TO_FILL.md`

```markdown
# Image Paths To Fill

Save replacement images at these exact public paths so the site can load them without code changes:

- `public/images/golden-cross/hero-home.png`
- `public/images/golden-cross/interior-feature.png`
- `public/images/golden-cross/feature-marble.png`
- `public/images/properties/property-residential.png`
- `public/images/properties/property-commercial.png`
- `public/images/properties/property-land.png`
- `public/images/properties/property-luxury.png`
- `public/images/team/golden-cross-team.png`

The React code references these as `/images/...` paths.

```
