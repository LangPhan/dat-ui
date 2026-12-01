import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/sections/site-header';
import { HeroSection } from '@/components/sections/hero-section';
import { WhySection } from '@/components/sections/why-section';
import { ComponentCatalog } from '@/components/sections/component-catalog';
import { ThemeStudio } from '@/components/sections/theme-studio';
import { InstallFaqSection } from '@/components/sections/install-faq-section';
import { BottomCtaFooter } from '@/components/sections/bottom-cta-footer';

export default function HomePage() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <WhySection />
          <ComponentCatalog />
          <ThemeStudio />
          <InstallFaqSection />
        </main>
        <BottomCtaFooter />
      </div>
    </ThemeProvider>
  );
}
