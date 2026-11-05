/**
 * Stock images and videos stay on direct links.
 * Do not download them into this project.
 */
export function pexelsImage(id, width = 1600) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

/** Direct Pexels file URLs. These are not downloaded into the project. */
export const HERO_BACKGROUND_VIDEOS = [
  'https://videos.pexels.com/video-files/39157031/16662827_1920_1080_25fps.mp4',
  'https://videos.pexels.com/video-files/11760750/11760750-hd_2048_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/5446310/5446310-hd_1920_1080_30fps.mp4',
];

export const ANIMAL_MEDIA = {
  lion: pexelsImage(615480),
  elephant: pexelsImage(39464982),
  eagle: pexelsImage(1931293),
  wildebeest: pexelsImage(7205279),
  wilddog: pexelsImage(12334496),
  rhino: pexelsImage(35413122),
  giraffe: pexelsImage(9539030),
  serengeti: pexelsImage(20179684),
};

/** Partner brand marks — remote URLs only, not saved in the project. */
export const PARTNER_LOGOS = {
  tanapa:
    'https://images.seeklogo.com/logo-png/55/1/tanzania-national-parks-tanapa-logo-png_seeklogo-556945.png',
  ncaa: 'https://www.ncaa.go.tz/wp-content/uploads/2022/08/logo_new-300x297.png',
  ttb: 'https://images.seeklogo.com/logo-png/55/1/tanzania-tourist-board-logo-png_seeklogo-556859.png',
  airTanzania:
    'https://www.airtanzania.co.tz/templates/atcmain/images/logo_airtz_header.png',
  precisionAir:
    'https://images.seeklogo.com/logo-png/27/1/precision-air-logo-png_seeklogo-277732.png',
  coastal: 'https://www.google.com/s2/favicons?domain=coastal.co.tz&sz=256',
  tripadvisor:
    'https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg',
  safariBookings:
    'https://cfstatic.safaribookings.com/img/logos/logo-square.png',
  tourHq: 'https://res.cloudinary.com/tourhq/image/upload/v1685868382/Logo/logo.png',
};
