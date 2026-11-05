// Reviews sourced from the Mori Tours & Safaris Google Maps listing.
// https://www.google.com/maps/place/Mori+Tours+%26+Safaris/
// Update this file when new Google reviews appear, or set
// REACT_APP_GOOGLE_MAPS_API_KEY to load live Places API reviews.

export const GOOGLE_BUSINESS_RATING = 5;
export const GOOGLE_BUSINESS_REVIEW_COUNT = 5;

const RELATIVE_TIME_UNITS = {
  second: 1,
  seconds: 1,
  minute: 60,
  minutes: 60,
  hour: 3600,
  hours: 3600,
  day: 86400,
  days: 86400,
  week: 604800,
  weeks: 604800,
  month: 2629800,
  months: 2629800,
  year: 31557600,
  years: 31557600,
};

function relativeTimeToAgeSeconds(label = '') {
  const normalized = String(label).trim().toLowerCase();
  if (!normalized) return Number.POSITIVE_INFINITY;
  if (normalized.includes('just now') || normalized.includes('a moment')) return 0;

  const match = normalized.match(
    /(\d+|a|an)\s+(second|seconds|minute|minutes|hour|hours|day|days|week|weeks|month|months|year|years)/,
  );
  if (!match) return Number.POSITIVE_INFINITY;

  const amount = match[1] === 'a' || match[1] === 'an' ? 1 : Number(match[1]);
  const unitSeconds = RELATIVE_TIME_UNITS[match[2]] || Number.POSITIVE_INFINITY;
  return amount * unitSeconds;
}

export function sortReviewsNewestFirst(reviews = []) {
  return [...reviews].sort((a, b) => {
    const timeA = Number(a.time);
    const timeB = Number(b.time);
    if (Number.isFinite(timeA) && Number.isFinite(timeB) && timeA !== timeB) {
      return timeB - timeA;
    }

    return relativeTimeToAgeSeconds(a.trip) - relativeTimeToAgeSeconds(b.trip);
  });
}

export const GOOGLE_MAPS_REVIEWS = sortReviewsNewestFirst([
  {
    id: 'google-salvation-army',
    name: 'salvation army',
    origin: 'Google review',
    rating: '5.0',
    trip: '5 months ago',
    quote:
      'Hi mori Tours, am so glad to work with you in your perfect tour adventures in my country.',
  },
  {
    id: 'google-krixtian-lee',
    name: 'Krixtian Lee',
    origin: 'Google review',
    rating: '5.0',
    trip: '2 years ago',
    quote: 'Incredible',
  },
  {
    id: 'google-jeska-mutatina',
    name: 'jeska mutatina',
    origin: 'Google review',
    rating: '5.0',
    trip: '4 years ago',
    quote:
      "For our honeymoon, my wife and I decided to climb Mount Kilimanjaro and chose Kwesa Tours. We couldn't have chosen any better. The team was extremely professional: 1 guide per person and 6 porters (including a cook). We were taken care of with a lot of attention, the team treated us really well (including hot water bags before sleeping for the cold, a gentle a nice touch we were not seeing with the other groups). We had medical checks twice per day. We couldn't make it to the summit without the help and care of the guides, Stanley and Rodgers. In the hotel where we stayed before and after the climbing, we had good briefings with Mori Tours crew. Also, they offer equipment for rent needed for the climbing, if needed: this were of high quality brands. We highly recommend Kwesa tours, they were awesome! thanks Mori Tours",
  },
  {
    id: 'google-kurambe-marite',
    name: 'kurambe marite',
    origin: 'Google review · Local Guide',
    rating: '5.0',
    trip: '8 years ago',
    quote: 'Good for observation of animals varieties and learning!!',
  },
  {
    id: 'google-frank-emmanuely',
    name: 'Frank Emmanuely',
    origin: 'Google review',
    rating: '5.0',
    trip: '8 years ago',
    quote: 'Explore the magic and hidden beaut of Tanzania',
  },
]);
