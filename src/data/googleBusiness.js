// Google Business Profile for Mori Tours & Safaris.
// Maps listing: https://www.google.com/maps/place/Mori+Tours+%26+Safaris/...
import { SITE_URL } from '../config/site';

const DEFAULT_GOOGLE_PLACE_ID = 'ChIJDRPOAqbZORgRFu21Q5Kjw4c';
const DEFAULT_GOOGLE_PROFILE_URL =
  'https://www.google.com/maps/place/Mori+Tours+%26+Safaris/@-3.3384255,37.350893,17z/data=!3m1!4b1!4m6!3m5!1s0x1839d9a602ce130d:0x87c3a39243b5ed16!8m2!3d-3.3384255!4d37.350893!16s%2Fg%2F11fzffyp49';

const GOOGLE_PLACE_ID = process.env.REACT_APP_GOOGLE_PLACE_ID || DEFAULT_GOOGLE_PLACE_ID;

const GOOGLE_BUSINESS_NAME = 'Mori Tours & Safaris';

export function getGooglePlaceId() {
  return GOOGLE_PLACE_ID;
}

export function getGoogleWriteReviewUrl() {
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
    GOOGLE_PLACE_ID,
  )}`;
}

export function getGoogleProfileUrl() {
  return DEFAULT_GOOGLE_PROFILE_URL;
}

export function getLocalBusinessReviewSchema(reviewCount = 3, ratingValue = 5) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: GOOGLE_BUSINESS_NAME,
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Moshi',
      addressRegion: 'Kilimanjaro',
      addressCountry: 'TZ',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(ratingValue),
      reviewCount: String(reviewCount),
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: [getGoogleProfileUrl()],
  };
}
