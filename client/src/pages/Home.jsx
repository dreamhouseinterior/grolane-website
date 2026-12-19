import Hero from '../components/Hero.jsx';
import Quality from '../components/Quality.jsx';
import Process from '../components/Process.jsx';
import ScopeBuilder from '../components/ScopeBuilder.jsx';
import TechStack from '../components/TechStack.jsx';
import { useLang } from '../i18n/LanguageContext.jsx';
import {
  SquadSection, EngagementModels, ServicesStrip, WalkInSolutions, IndustriesStrip,
  WeeklyTracking, SimpleStart, WhyGrolane, Faq,
} from '../components/HomeSections.jsx';

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <Hero />
      <SquadSection />
      <EngagementModels />
      <Quality />
      <ServicesStrip />
      <WalkInSolutions />
      <IndustriesStrip />
      <Process />
      <WeeklyTracking />
      <ScopeBuilder />
      <SimpleStart />
      <WhyGrolane />
      <TechStack title={t('about.techT')} />
      <Faq />
    </>
  );
}
