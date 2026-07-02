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