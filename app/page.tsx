import Link from "next/link";
import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Performance from '@/components/Performance';
import EliteAccolades from '@/components/EliteAccolades';
import SocialShowcase from '@/components/SocialShowcase';
import { LogosSlider } from '@/components/LogosSlider';
import Neighborhoods from '@/components/Neighborhoods';
import Testimonials from '@/components/Testimonials';
import VideoTestimonials from '@/components/VideoTestimonials';
import YouTubeTestimonials from '@/components/YouTubeTestimonials';
import Media from '@/components/Media';
import FeaturedSpotlight from '@/components/FeaturedSpotlight';
import LeadCapture from '@/components/LeadCapture';
import Footer from '@/components/Footer';
import { AchievementBanner } from "@/components/achievement-banner";
import TikTokLive from '@/components/TikTokLive';
import InstagramLive from '@/components/InstagramLive';
import GoogleReviewsLive from '@/components/GoogleReviewsLive';

  export default function Home() {
  return (
    <main className="min-h-screen">
      <AchievementBanner />
      <Navbar />
      <About />
      <Performance />
      <EliteAccolades />
      <SocialShowcase />
      <TikTokLive />
      <InstagramLive />
      <GoogleReviewsLive />
      {/* <LogosSlider /> */}
      <Neighborhoods />
      <section className="mx-auto max-w-6xl px-6 py-10 text-slate-900">
        <h2 className="font-serif text-3xl">Looking north of Brampton?</h2>
        <p className="mt-3">Compare routes, floor plans and release details as you shortlist new communities around Mayfield Road.</p>
        <Link className="mt-4 inline-block underline" href="/guides/compare-new-homes-brampton-south-caledon">
          Read the Brampton and South Caledon buyer guide
        </Link>
      </section>
      <Testimonials />
      <YouTubeTestimonials />
      <VideoTestimonials />
      <FeaturedSpotlight />
      <LeadCapture />
      <Footer />
    </main>
  );
}
