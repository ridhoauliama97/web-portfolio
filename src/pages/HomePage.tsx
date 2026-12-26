import { ContactSection } from '../components/ContactSection';
import { CraftStory } from '../components/CraftStory';
import { FaqSection } from '../components/FaqSection';
import { FilmStory } from '../components/FilmStory';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { IdeaCloud } from '../components/IdeaCloud';
import { MemoryStory } from '../components/MemoryStory';
import { PackagesSection } from '../components/PackagesSection';
import { PartnerBand } from '../components/PartnerBand';
import { ProcessStory } from '../components/ProcessStory';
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
      <PackagesSection onInquiry={onInquiry} />
      <ContactSection inquiry={inquiry} />
      <FaqSection />
      <Footer onInquiry={onInquiry} />
    </>
  );
}
