import { doctorData } from './data.js';
import { TopNav } from './components/TopNav.jsx';
import { Hero } from './components/Hero.jsx';
import { TrustStrip } from './components/TrustStrip.jsx';
import { Expertise } from './components/Expertise.jsx';
import { Impact } from './components/Impact.jsx';
import { Research } from './components/Research.jsx';
import { Trust } from './components/Trust.jsx';
import { Logistics } from './components/Logistics.jsx';
import { Footer } from './components/Footer.jsx';
import { MobileFab } from './components/MobileFab.jsx';

export default function App() {
  const d = doctorData;
  const initials = d.identity.fullName
    .split(/\s+/)
    .map(n => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <>
      <TopNav
        doctorName={d.identity.fullName}
        bookingHref={d.logistics.bookingHref}
        initials={initials}
      />
      <main>
        <Hero
          identity={d.identity}
          bookingHref={d.logistics.bookingHref}
          phone={d.logistics.phone}
        />
        <TrustStrip impact={d.impact} />
        <Expertise expertise={d.expertise} />
        <Impact impact={d.impact} />
        <Research research={d.research} />
        <Trust trust={d.trust} />
        <Logistics logistics={d.logistics} />
      </main>
      <Footer identity={d.identity} logistics={d.logistics} />
      <MobileFab href={d.logistics.bookingHref} />
    </>
  );
}
