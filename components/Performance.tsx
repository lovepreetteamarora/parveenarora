import Image from 'next/image';
import type { GoogleReviewsSummary } from '@/lib/google-business-client';

const recognition = [
  { image: '/thumbnails/rank-my-agent.png', source: 'RankMyAgent', title: 'Top Rated Agent of the Year' },
  { image: '/rate-agent-badhe.svg', source: 'RankMyAgent', title: 'Best of 2024' },
  { image: '/thumbnails/facebook-rating.png', source: 'Facebook', title: '5-star rating' },
];

export default function Performance({ googleReviews }: { googleReviews: GoogleReviewsSummary | null }) {
  const googleTitle = googleReviews && googleReviews.totalReviewCount > 0
    ? `${googleReviews.averageRating.toFixed(1)} from ${googleReviews.totalReviewCount.toLocaleString('en-CA')} reviews`
    : 'Read client reviews';

  return (
    <section id="performance" aria-labelledby="recognition-heading" className="bg-white py-14 text-[#221a17] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 id="recognition-heading" className="mb-6 font-serif text-4xl tracking-tight sm:text-5xl">Recognition and ratings</h2>
        <ul className="grid grid-cols-2 gap-px border border-[#e4dacf] bg-[#e4dacf] lg:grid-cols-4">
          <li className="bg-[#fffdf9]">
            <a href="#google-reviews" className="flex h-full flex-col items-start justify-between gap-4 p-4 hover:bg-[#f8f4ed] sm:p-6">
              <Image src="/thumbnails/google-review.png" alt="" width={120} height={48} className="h-9 w-auto max-w-full object-contain object-left" />
              <div>
                <p className="text-xs font-bold text-[#7c2233]">Google</p>
                <p className="mt-1 text-sm font-bold leading-6">{googleTitle}</p>
              </div>
            </a>
          </li>
          {recognition.map(({ image, source, title }) => (
            <li key={title} className="flex flex-col items-start justify-between gap-4 bg-[#fffdf9] p-4 sm:p-6">
              <Image src={image} alt="" width={120} height={48} className="h-9 w-auto max-w-full object-contain object-left" />
              <div>
                <p className="text-xs font-bold text-[#7c2233]">{source}</p>
                <p className="mt-1 text-sm font-bold leading-6">{title}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
