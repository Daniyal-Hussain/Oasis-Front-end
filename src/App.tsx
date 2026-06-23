import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import WhatsAppButton from './components/WhatsAppButton';

import Home from './pages/Home';
import About from './pages/About';
import Rooms from './pages/Rooms';
import RoomDetails from './pages/RoomDetails';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Facilities from './pages/Facilities';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import ServicesList from './pages/ServicesList';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import BlogStandard from './pages/BlogStandard';
import Testimonials from './pages/Testimonials';
import Team from './pages/Team';
import TeamDetails from './pages/TeamDetails';
import Pricing from './pages/Pricing';
import Offers from './pages/Offers';
import OfferDetails from './pages/OfferDetails';
import Restaurant from './pages/Restaurant';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ComingSoon from './pages/ComingSoon';
import NotFound from './pages/NotFound';

const STANDALONE_ROUTES = ['/login', '/sign-up', '/forgot-password', '/coming-soon'];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isStandalone = STANDALONE_ROUTES.includes(pathname);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <>
      <ScrollToTop />
      {!isStandalone && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/room-list" element={<Rooms />} />
          <Route path="/room-details/:id" element={<RoomDetails />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service-details/:id" element={<ServiceDetails />} />
          <Route path="/services-list" element={<ServicesList />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-details/:id" element={<BlogDetails />} />
          <Route path="/blog-standard" element={<BlogStandard />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team-details/:id" element={<TeamDetails />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/offer-details/:id" element={<OfferDetails />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isStandalone && <Footer />}
      {!isStandalone && <BackToTop />}
      {!isStandalone && <WhatsAppButton />}
    </>
  );
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={base}>
      <Layout />
    </BrowserRouter>
  );
}
