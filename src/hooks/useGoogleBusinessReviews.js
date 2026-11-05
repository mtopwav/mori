import { useEffect, useState } from 'react';
import { getGooglePlaceId } from '../data/googleBusiness';
import {
  GOOGLE_BUSINESS_RATING,
  GOOGLE_BUSINESS_REVIEW_COUNT,
  GOOGLE_MAPS_REVIEWS,
  sortReviewsNewestFirst,
} from '../data/googleReviews';
import { canFetchGoogleReviews, fetchGooglePlaceReviews } from '../utils/googleMapsPlaces';

const FALLBACK_STATE = {
  status: 'ready',
  reviews: sortReviewsNewestFirst(GOOGLE_MAPS_REVIEWS),
  rating: GOOGLE_BUSINESS_RATING,
  reviewCount: GOOGLE_BUSINESS_REVIEW_COUNT,
  error: null,
  source: 'google-maps',
};

export default function useGoogleBusinessReviews() {
  const [state, setState] = useState(
    canFetchGoogleReviews()
      ? {
          status: 'loading',
          reviews: FALLBACK_STATE.reviews,
          rating: GOOGLE_BUSINESS_RATING,
          reviewCount: GOOGLE_BUSINESS_REVIEW_COUNT,
          error: null,
          source: 'google-maps',
        }
      : FALLBACK_STATE,
  );

  useEffect(() => {
    if (!canFetchGoogleReviews()) {
      return undefined;
    }

    let cancelled = false;

    fetchGooglePlaceReviews(getGooglePlaceId())
      .then((place) => {
        if (cancelled) return;
        if (!place.reviews.length) {
          setState(FALLBACK_STATE);
          return;
        }
        setState({
          status: 'ready',
          reviews: sortReviewsNewestFirst(place.reviews),
          rating: place.rating ?? GOOGLE_BUSINESS_RATING,
          reviewCount: place.reviewCount || place.reviews.length,
          error: null,
          source: 'places-api',
        });
      })
      .catch(() => {
        if (cancelled) return;
        setState(FALLBACK_STATE);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
