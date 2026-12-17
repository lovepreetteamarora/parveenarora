import Link from 'next/link';
import { connection } from 'next/server';
import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Performance from '@/components/Performance';
import EliteAccolades from '@/components/EliteAccolades';
import SocialShowcase from '@/components/SocialShowcase';
import Neighborhoods from '@/components/Neighborhoods';
import VideoTestimonials from '@/components/VideoTestimonials';
import YouTubeTestimonials from '@/components/YouTubeTestimonials';
import FeaturedSpotlight from '@/components/FeaturedSpotlight';
import LeadCapture from '@/components/LeadCapture';
import Footer from '@/components/Footer';
import { AchievementBanner } from '@/components/achievement-banner';
import TikTokLive from '@/components/TikTokLive';
import InstagramLive from '@/components/InstagramLive';
import GoogleReviewsLive from '@/components/GoogleReviewsLive';
import { getGoogleReviews } from '@/lib/google-business';

export default async function Home() {
  await connection();
  const googleReviews = await getGoogleReviews();
  const googleSummary = googleReviews ? {
    averageRating: googleReviews.averageRating,
    totalReviewCount: googleReviews.totalReviewCount,
  } : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <AchievementBanner />
        <About />
        <GoogleReviewsLive feed={googleReviews} />
        <Performance googleReviews={googleSummary} />
        <EliteAccolades />
        <Neighborhoods />
        <section className="mx-auto max-w-7xl px-5 py-10 text-[#221a17] sm:px-8 lg:px-12">
          <div className="border-l-2 border-[#7c2233] bg-[#f8f4ed] p-5 sm:p-8">
            <h2 className="font-serif text-3xl">Looking north of Brampton?</h2>
            <p className="mt-3 text-sm leading-7 text-[#51433b]">Compare routes, floor plans and release details as you shortlist new communities around Mayfield Road.</p>
            <Link className="mt-4 inline-block text-sm font-bold text-[#7c2233] underline underline-offset-4" href="/guides/compare-new-homes-brampton-south-caledon">
              Read the Brampton and South Caledon buyer guide
            </Link>
          </div>
        </section>
        <YouTubeTestimonials />
        <VideoTestimonials />
        <SocialShowcase />
        <TikTokLive />
        <InstagramLive />
        <FeaturedSpotlight />
        <LeadCapture />
      </main>
      <Footer />
    </>
  );
}
