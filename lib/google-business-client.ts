export type GoogleReview = {
  id: string;
  author: string;
  photoUrl: string | null;
  rating: number;
  text: string;
  createdAt: string;
};

export type GoogleReviewsFeed = {
  averageRating: number;
  totalReviewCount: number;
  fetchedAt: string;
  reviews: GoogleReview[];
};

export type GoogleReviewsSummary = Pick<GoogleReviewsFeed, 'averageRating' | 'totalReviewCount'>;

const teamAroraReviewUrl = 'https://www.teamarora.com/wp-json/teamarora/v1/mississauga-review-display';
const mississaugaPlaceId = 'ChIJhQDDb1E_K4gRxAf_iT9J6VI';
const reviewLimit = 10;
export const REVIEW_REFRESH_MS = 5 * 60 * 1000;
export const REVIEW_MAX_AGE_MS = 60 * 60 * 1000;
export const REVIEW_RETRY_MS = 60 * 1000;

export async function fetchGoogleReviews(request = fetch): Promise<GoogleReviewsFeed> {
  const response = await request(teamAroraReviewUrl, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(4500),
  });
  if (!response.ok) throw new Error(`Team Arora Google reviews request failed (${response.status})`);

  const data = await response.json();
  if (data?.provider !== 'google' || data.placeId !== mississaugaPlaceId ||
      !Number.isSafeInteger(data.totalReviewCount) || data.totalReviewCount < 0 ||
      (data.totalReviewCount > 0 && (!Number.isFinite(data.averageRating) || data.averageRating < 1 || data.averageRating > 5)) ||
      !Array.isArray(data.reviews)) {
    throw new Error('Invalid Team Arora Google reviews response');
  }

  const reviews: GoogleReview[] = [];
  const seen = new Set<string>();
  for (const review of data.reviews) {
    if (!review || typeof review.id !== 'string' || !review.id || seen.has(review.id) ||
        !Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5 ||
        typeof review.createdAt !== 'string' || !Number.isFinite(Date.parse(review.createdAt))) continue;

    seen.add(review.id);
    let photoUrl: string | null = null;
    try {
      const url = new URL(review.photoUrl);
      if (url.protocol === 'https:' && (url.hostname === 'googleusercontent.com' || url.hostname.endsWith('.googleusercontent.com'))) {
        photoUrl = url.href;
      }
    } catch { /* Use initials when no valid profile photo is present. */ }
    reviews.push({
      id: review.id,
      author: typeof review.author === 'string' && review.author.trim() ? review.author : 'Google reviewer',
      photoUrl,
      rating: review.rating,
      text: typeof review.text === 'string' ? review.text : '',
      createdAt: review.createdAt,
    });
    if (reviews.length === reviewLimit) break;
  }
  if ((data.totalReviewCount > 0 && !reviews.length) || reviews.length > data.totalReviewCount) {
    throw new Error('Invalid Team Arora Google review list');
  }

  return {
    averageRating: data.totalReviewCount > 0 ? data.averageRating : 0,
    totalReviewCount: data.totalReviewCount,
    fetchedAt: new Date().toISOString(),
    reviews,
  };
}

// Refresh on demand. Keep only a short-lived process-local copy for availability.
export function createReviewsSource(load: () => Promise<GoogleReviewsFeed>, now = Date.now) {
  let cached: GoogleReviewsFeed | null = null;
  let fetchedAt = 0;
  let retryAt = 0;
  let pending: Promise<GoogleReviewsFeed | null> | null = null;
  let expiry: ReturnType<typeof setTimeout> | undefined;

  const usable = () => {
    if (cached && now() - fetchedAt >= REVIEW_MAX_AGE_MS) cached = null;
    return cached;
  };

  return async (): Promise<GoogleReviewsFeed | null> => {
    const previous = usable();
    if (previous && now() - fetchedAt < REVIEW_REFRESH_MS) return previous;
    if (now() < retryAt) return previous;
    if (pending) return pending;

    pending = Promise.resolve().then(load).then(
      (feed) => {
        cached = feed;
        fetchedAt = now();
        retryAt = 0;
        clearTimeout(expiry);
        expiry = setTimeout(() => { cached = null; }, REVIEW_MAX_AGE_MS);
        expiry.unref?.();
        return feed;
      },
      () => {
        console.warn('Team Arora Google reviews refresh failed; retrying after one minute.');
        retryAt = now() + REVIEW_RETRY_MS;
        return usable();
      },
    ).finally(() => {
      pending = null;
    });

    return pending;
  };
}
