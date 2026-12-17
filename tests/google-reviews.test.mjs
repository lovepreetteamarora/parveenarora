import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchGoogleReviews, createReviewsSource, REVIEW_REFRESH_MS, REVIEW_MAX_AGE_MS, REVIEW_RETRY_MS } from '../lib/google-business-client.ts';

const review = {
  id: 'one',
  author: 'A Client',
  photoUrl: 'https://lh3.googleusercontent.com/photo',
  rating: 2,
  text: 'Original unedited text.',
  createdAt: '2026-11-20T10:00:00Z',
};
const payload = {
  provider: 'google',
  placeId: 'ChIJhQDDb1E_K4gRxAf_iT9J6VI',
  averageRating: 4.8,
  totalReviewCount: 460,
  reviews: [review],
};
const feed = { averageRating: 4.8, totalReviewCount: 460, fetchedAt: new Date().toISOString(), reviews: [] };
const reply = (data = payload) => async () => Response.json(data);

test('uses the Team Arora review display and preserves the original review and rating', async () => {
  const result = await fetchGoogleReviews(async (url, options) => {
    assert.equal(url, 'https://www.teamarora.com/wp-json/teamarora/v1/mississauga-review-display');
    assert.equal(options.cache, 'no-store');
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal);
    assert.deepEqual(options.headers, { Accept: 'application/json' });
    return Response.json({ ...payload, ignored: 'internal-data' });
  });
  assert.equal(result.totalReviewCount, 460);
  assert.equal(result.averageRating, 4.8);
  assert.deepEqual(result.reviews, [review]);
  assert.doesNotMatch(JSON.stringify(result), /internal-data/);
});

test('bounds the list and handles duplicate IDs, missing names, and unsafe photos', async () => {
  const reviews = [
    review,
    review,
    { ...review, id: 'anon', author: '', text: undefined, photoUrl: null },
    { ...review, id: 'unsafe', photoUrl: 'https://googleusercontent.com.evil.test/p' },
    ...Array.from({ length: 20 }, (_, i) => ({ ...review, id: `review-${i}` })),
  ];
  const result = await fetchGoogleReviews(reply({ ...payload, reviews }));
  assert.equal(result.reviews.length, 10);
  assert.equal(new Set(result.reviews.map(r => r.id)).size, 10);
  assert.equal(result.reviews[1].author, 'Google reviewer');
  assert.equal(result.reviews[1].text, '');
  assert.equal(result.reviews[2].photoUrl, null);
});

test('rejects a different source or location and invalid review summaries', async () => {
  for (const data of [
    { ...payload, provider: 'trustindex' },
    { ...payload, placeId: 'different-profile' },
    { ...payload, averageRating: 9 },
    { ...payload, reviews: [] },
    { ...payload, reviews: [{ ...review, rating: 8 }] },
  ]) {
    await assert.rejects(fetchGoogleReviews(reply(data)));
  }
});

test('supports a business with no reviews without inventing a rating', async () => {
  const result = await fetchGoogleReviews(reply({ ...payload, totalReviewCount: 0, reviews: [] }));
  assert.equal(result.averageRating, 0);
  assert.deepEqual(result.reviews, []);
});

test('HTTP failures do not leak upstream response bodies', async () => {
  await assert.rejects(fetchGoogleReviews(async () => new Response('private-internals', { status: 503 })),
    error => error.message === 'Team Arora Google reviews request failed (503)');
});

test('deduplicates concurrent requests, caches for five minutes and refreshes after expiry', async () => {
  let time = 0, calls = 0;
  const source = createReviewsSource(async () => { calls++; await Promise.resolve(); return feed; }, () => time);
  const results = await Promise.all([source(), source(), source()]);
  assert.equal(calls, 1);
  assert.ok(results.every(r => r === feed));
  time = REVIEW_REFRESH_MS - 1;
  await source();
  assert.equal(calls, 1);
  time++;
  await source();
  assert.equal(calls, 2);
});

test('backs off failures, serves recent cached data, discards it after one hour and recovers', async () => {
  let time = 0, calls = 0, fail = false;
  const source = createReviewsSource(async () => { calls++; if (fail) throw new Error('private-refresh'); return feed; }, () => time);
  assert.equal(await source(), feed);
  time = REVIEW_REFRESH_MS;
  fail = true;
  assert.equal(await source(), feed);
  assert.equal(await source(), feed);
  assert.equal(calls, 2);
  time = REVIEW_MAX_AGE_MS;
  assert.equal(await source(), null);
  fail = false;
  time += REVIEW_RETRY_MS;
  assert.equal(await source(), feed);
});

test('first-load failures return null and retry only after one minute', async () => {
  let time = 0, calls = 0;
  const source = createReviewsSource(async () => { calls++; throw new Error('unavailable'); }, () => time);
  assert.equal(await source(), null);
  assert.equal(await source(), null);
  assert.equal(calls, 1);
  time = REVIEW_RETRY_MS;
  assert.equal(await source(), null);
  assert.equal(calls, 2);
});
