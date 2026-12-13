import React from 'react';
import { catalogService, cmsService } from '@/services';
import { HeroCarousel } from '@/components/home/HeroCarousel';
import { TrustBadges } from '@/components/home/TrustBadges';
import { SeasonalPromoStrip } from '@/components/home/SeasonalPromoStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { PromoSplitBanners } from '@/components/home/PromoSplitBanners';
import { BestSellersSection } from '@/components/home/BestSellersSection';
import { WhyTheBloomingHer } from '@/components/home/WhyTheBloomingHer';
import { Under10kSection } from '@/components/home/Under10kSection';
import { EventsSection } from '@/components/home/EventsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CommunitySection } from '@/components/home/CommunitySection';
import { RecommendedProductsGrid } from '@/components/recommendation/RecommendedProductsGrid';
import { RecentlyViewedSection } from '@/components/recommendation/RecentlyViewedSection';
import { FaqSection } from '@/components/home/FaqSection';
import { EverydayEssentialsSection } from '@/components/home/EverydayEssentialsSection';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Feminine Care & Wellness Products in Nigeria | TheBloomingHer',
  description:
    'Discover authentic feminine care, period care kits, menstrual heating belts, intimate hygiene products, everyday lifestyle essentials, and women self-care products in Lagos, Nigeria. Enjoy fast Lagos delivery and nationwide shipping.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Feminine Care & Wellness Products in Nigeria | TheBloomingHer',
    description:
      'Shop authentic feminine care, menstrual comfort kits, intimate hygiene essentials, everyday lifestyle items, and self-care products in Lagos, Nigeria.',
    url: '/',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'TheBloomingHer Care & Wellness Nigeria',
      },
    ],
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  const [categories, bestSellers, under10k, everydayEssentials, cmsConfig, heroBanners, activeEvents, faqs] = await Promise.all([
    catalogService.getCategories(),
    catalogService.getBestSellers(5),
    catalogService.getUnder10k(8),
    catalogService.getProducts({ categorySlug: 'everyday-essentials', pageSize: 4 }),
    cmsService.getHomepageConfig(),
    cmsService.getActiveBanners('homepage_hero'),
    cmsService.getActiveEvents(),
    cmsService.getPublicFaqs(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Dynamic Hero Promotional Carousel (Marketing CMS Driven) */}
      <HeroCarousel banners={heroBanners} />

      {/* 2. Value & Trust Badges Strip */}
      <TrustBadges />

      {/* 2b. Subtle Modular Seasonal Strip (Active Nov 20 – Jan 7) */}
      <SeasonalPromoStrip />

      {/* 3. Shop By Category Showcase */}
      <CategoryGrid categories={categories} />

      {/* 4. Promotional Feature Split Banners */}
      <PromoSplitBanners banners={cmsConfig.splitBanners} />

      {/* 5. Best Sellers Section */}
      <BestSellersSection products={bestSellers} />

      {/* 5b. Everyday Essentials Showcase */}
      <EverydayEssentialsSection products={everydayEssentials.data} />

      {/* 6. Community & Wellness Events Showcase */}
      <EventsSection events={activeEvents} />

      {/* 7. Why TheBloomingHer Brand Value Pillars */}
      <WhyTheBloomingHer />

      {/* 8. Under ₦10,000 Finds */}
      <Under10kSection products={under10k} />

      {/* 9. Social Proof & Verified Customer Reviews */}
      <TestimonialsSection testimonials={cmsConfig.testimonials} />

      {/* 10. Personalized Recommendations & Trending Discoveries */}
      <div className="w-[94%] sm:w-[90%] md:w-[85%] max-w-[85%] mx-auto py-12">
        <RecommendedProductsGrid
          context="homepage"
          title="Recommended For You"
          subtitle="Tailored to your wellness interests and shopping activity in Nigeria."
          limit={4}
        />

        <div className="mt-8">
          <RecentlyViewedSection limit={4} />
        </div>
      </div>

      {/* 11. Interactive FAQ Section (Database-Driven) */}
      <FaqSection initialFaqs={faqs} />

      {/* 12. Newsletter & WhatsApp VIP Concierge */}
      <CommunitySection />
    </div>
  );
}
