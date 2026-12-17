'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Star } from 'lucide-react';
import type { GoogleReview, GoogleReviewsFeed } from '@/lib/google-business-client';
import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL } from '@/lib/google-review-links';

const initialVisible = 3;
const dateFormat = new Intl.DateTimeFormat('en-CA', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'America/Toronto',
});

function ReviewCard({ review }: { review: GoogleReview }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const initials = review.author.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('');

  return (
    <article data-google-review className="flex min-w-0 flex-col border border-[#e4dacf] bg-[#fffdf9] p-5 sm:p-6">
      <div role="img" aria-label={`${review.rating} out of 5 stars`} className="mb-4 flex gap-0.5 text-[#92531e]">
        {[1, 2, 3, 4, 5].map(star => <Star key={star} aria-hidden="true" className={`size-4 ${star <= review.rating ? 'fill-current' : 'text-[#b9a696]'}`} />)}
      </div>
      {review.text.length > 220 ? (
        <details className="group text-sm leading-7 text-[#51433b]">
          <summary className="cursor-pointer list-none break-words [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c2233] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{review.text.slice(0, 220)}…<br /></span>
            <span className="font-bold text-[#7c2233] underline underline-offset-4">
              <span className="group-open:hidden">Read full review</span>
              <span className="hidden group-open:inline">Close full review</span>
              <span className="sr-only"> by {review.author}</span>
            </span>
          </summary>
          <p className="mt-2 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{review.text}</p>
        </details>
      ) : (
        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#51433b] [overflow-wrap:anywhere]">
          {review.text || 'Star rating only'}
        </p>
      )}
      <footer className="mt-auto flex items-center gap-3 pt-6">
        {review.photoUrl && !photoFailed ? (
          <Image src={review.photoUrl} alt="" width={40} height={40} unoptimized onError={() => setPhotoFailed(true)} className="size-10 shrink-0 rounded-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#efe3d7] text-xs font-bold text-[#7c2233]">{initials}</span>
        )}
        <div className="min-w-0">
          <h3 className="break-words text-sm font-bold text-[#221a17]">{review.author}</h3>
          <p className="mt-1 text-xs text-[#63544e]">Google · <time dateTime={review.createdAt}>{dateFormat.format(new Date(review.createdAt))}</time></p>
        </div>
      </footer>
    </article>
  );
}

export default function GoogleReviewsLive({ feed }: { feed: GoogleReviewsFeed | null }) {
  const [showAll, setShowAll] = useState(false);
  const count = feed?.totalReviewCount ?? 0;
  const visibleReviews = feed?.reviews.slice(0, showAll ? feed.reviews.length : initialVisible) ?? [];

  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      data-review-provider={feed ? 'google' : undefined}
      data-review-count={feed?.totalReviewCount}
      className="scroll-mt-24 border-y border-[#e4dacf] bg-[#f8f4ed] py-14 text-[#221a17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-col gap-6 sm:mb-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="google-reviews-heading" className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">What clients say</h2>
            <p className="mt-2 text-sm leading-6 text-[#63544e]">Google Reviews · Team Arora, Mississauga</p>
          </div>
          {feed && count > 0 && (
            <div className="flex items-center gap-3 lg:pb-1">
              <span className="font-serif text-5xl leading-none text-[#7c2233]">{feed.averageRating.toFixed(1)}</span>
              <Star aria-hidden="true" className="size-5 shrink-0 fill-[#92531e] text-[#92531e]" />
              <span className="border-l border-[#d5c6b7] pl-3 text-sm leading-6 text-[#51433b]">
                out of 5 from <strong className="font-bold">{count.toLocaleString('en-CA')}</strong> Google reviews
              </span>
            </div>
          )}
        </div>
        {visibleReviews.length > 0 ? (
          <div id="recent-google-reviews" className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map(review => <ReviewCard key={review.id} review={review} />)}
          </div>
        ) : (
          <p className="border border-[#e4dacf] bg-[#fffdf9] p-5 text-sm leading-7 text-[#51433b]">
            {feed ? 'No reviews have been posted yet.' : 'You can read the latest reviews directly on Google.'}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-[#7c2233] px-4 py-2 text-sm font-bold text-white hover:bg-[#5f1827]">
            Read reviews on Google <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#7c2233] hover:underline">
            Write a review <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          {feed && feed.reviews.length > initialVisible && (
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="recent-google-reviews"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#51433b] hover:text-[#7c2233]"
            >
              {showAll ? 'Show fewer reviews' : 'Show more recent reviews'} <ChevronDown aria-hidden="true" className={`size-4 ${showAll ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
