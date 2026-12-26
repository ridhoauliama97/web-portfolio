import { ContactSection } from '../components/ContactSection';
import { CraftStory } from '../components/CraftStory';
import { FaqSection } from '../components/FaqSection';
import { FilmStory } from '../components/FilmStory';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { IdeaCloud } from '../components/IdeaCloud';
import { MemoryStory } from '../components/MemoryStory';
import { PartnerBand } from '../components/PartnerBand';
import { ProcessStory } from '../components/ProcessStory';
import { ServicesSection } from '../components/ServicesSection';
import { StackSection } from '../components/StackSection';
import { WorkGrid } from '../components/WorkGrid';
import type { InquiryDraft, InquiryRequest } from '../lib/inquiry';

interface HomePageProps {
  inquiry: InquiryDraft | null;
  onInquiry: (draft: InquiryRequest) => void;
}

export function HomePage({ inquiry, onInquiry }: HomePageProps) {
  return (
    <>
      <Hero onInquiry={onInquiry} />
      <CraftStory onInquiry={onInquiry} />
      <WorkGrid />
      <IdeaCloud onInquiry={onInquiry} />
      <ProcessStory onInquiry={onInquiry} />
      <FilmStory />
      <MemoryStory />
      <StackSection />
      <PartnerBand />
      <ServicesSection onInquiry={onInquiry} />
      <ContactSection inquiry={inquiry} />
      <FaqSection />
      <Footer onInquiry={onInquiry} />
    </>
  );
}
