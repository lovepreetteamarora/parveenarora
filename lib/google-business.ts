import 'server-only';
import { cache } from 'react';
import { createReviewsSource, fetchGoogleReviews } from './google-business-client';

export const getGoogleReviews = cache(createReviewsSource(fetchGoogleReviews));
