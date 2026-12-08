import Hero from '../components/Hero.jsx';
import Quality from '../components/Quality.jsx';
import Process from '../components/Process.jsx';
import ScopeBuilder from '../components/ScopeBuilder.jsx';
import TechStack from '../components/TechStack.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';
import { ServicesStrip, WeeklyTracking, LanguageSection, IndustriesStrip, WhyGrolane, Faq } from '../components/HomeSections.jsx';

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <Hero />
      <Quality />
      <ServicesStrip />
      <Process />
      <WeeklyTracking />
      <ScopeBuilder />
      <LanguageSection />
      <IndustriesStrip />
      <WhyGrolane />
      <TechStack title={t('about.techT')} />
      <Faq />
    </>
  );
}







// import Hero from '../components/Hero.jsx';
// import Quality from '../components/Quality.jsx';
// import Process from '../components/Process.jsx';
// import ScopeBuilder from '../components/ScopeBuilder.jsx';

// export default function Home() {
//   return (
//     <>
//       <Hero />
//       <Quality />
//       <Process />
//       <ScopeBuilder />
//       {/* NEXT: Services, Industries, Weekly tracking, Language section, Why Grolane, FAQ */}
//     </>
//   );
// }