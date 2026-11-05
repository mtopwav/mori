const MAPS_SCRIPT_ID = 'mori-google-maps-places';

function getMapsApiKey() {
  return process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '';
}

function loadGoogleMapsPlaces(apiKey = getMapsApiKey()) {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Google Maps is only available in the browser.'));
  }

  if (!apiKey) {
    return Promise.reject(new Error('Missing REACT_APP_GOOGLE_MAPS_API_KEY.'));
  }

  if (window.google?.maps?.places) {
    return Promise.resolve(window.google.maps);
  }

  const existing = document.getElementById(MAPS_SCRIPT_ID);
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(window.google.maps), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load Google Maps.')), {
        once: true,
      });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.id = MAPS_SCRIPT_ID;
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey,
    )}&libraries=places`;
    script.onload = () => {
      if (window.google?.maps?.places) {
        resolve(window.google.maps);
      } else {
        reject(new Error('Google Places library did not load.'));
      }
    };
    script.onerror = () => reject(new Error('Failed to load Google Maps.'));
    document.head.appendChild(script);
  });
}

export function fetchGooglePlaceReviews(placeId) {
  if (!placeId) {
    return Promise.reject(new Error('Missing Google Place ID.'));
  }

  return loadGoogleMapsPlaces().then(
    (maps) =>
      new Promise((resolve, reject) => {
        const service = new maps.places.PlacesService(document.createElement('div'));
        service.getDetails(
          {
            placeId,
            fields: ['name', 'rating', 'user_ratings_total', 'url', 'reviews'],
          },
          (place, status) => {
            if (status !== maps.places.PlacesServiceStatus.OK || !place) {
              reject(new Error(`Google Places request failed: ${status}`));
              return;
            }

            const reviews = (place.reviews || [])
              .map((review, index) => ({
                id: `google-${review.time || index}`,
                name: review.author_name || 'Google reviewer',
                origin: 'Google review',
                rating: Number(review.rating || 0).toFixed(1),
                trip: review.relative_time_description || 'Google Business Profile',
                time: review.time || null,
                quote: review.text || '',
                profileUrl: review.author_url || '',
                profilePhotoUrl: review.profile_photo_url || '',
              }))
              .sort((a, b) => Number(b.time || 0) - Number(a.time || 0));

            resolve({
              name: place.name || 'Mori Tours',
              rating: place.rating ?? null,
              reviewCount: place.user_ratings_total ?? reviews.length,
              profileUrl: place.url || '',
              reviews,
            });
          },
        );
      }),
  );
}

export function canFetchGoogleReviews() {
  return Boolean(getMapsApiKey() && process.env.REACT_APP_GOOGLE_PLACE_ID);
}
