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
