import { useEffect, useState } from 'react';
import { EnquiryModalProvider } from '@/components/EnquiryModal';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { Fleet } from '@/components/Fleet';
import { Destinations } from '@/components/Destinations';
import { Hotels } from '@/components/Hotels';
import { Packages } from '@/components/Packages';
import { WhyChoose } from '@/components/WhyChoose';
import { About } from '@/components/About';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Admin } from '@/components/Admin';
import { useRevealAll } from '@/lib/hooks';

function useAdminRoute(): boolean {
  const [isAdmin, setIsAdmin] = useState(() => window.location.pathname === '/admin');
  useEffect(() => {
    const onChange = () => setIsAdmin(window.location.pathname === '/admin');
    window.addEventListener('popstate', onChange);
    window.addEventListener('pushstate', onChange);
    window.addEventListener('replacestate', onChange);
    return () => {
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('pushstate', onChange);
      window.removeEventListener('replacestate', onChange);
    };
  }, []);
  return isAdmin;
}

function App() {
  useRevealAll();
  const isAdmin = useAdminRoute();

  if (isAdmin) {
    return <Admin />;
  }

  return (
    <EnquiryModalProvider>
      <div className="min-h-screen bg-ink-950 text-white">
        <Navbar />
        <main>
          <Hero />
          <Intro />
          <Fleet />
          <Destinations />
          <Hotels />
          <Packages />
          <WhyChoose />
          <About />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </EnquiryModalProvider>
  );
}

export default App;
