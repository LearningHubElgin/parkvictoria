/**
 * ============================================================================
 * TEMPORARY MEDIA REGISTRY — COMMON CODE: `TEMP_MEDIA_`
 * ============================================================================
 * All temporary placeholder images and videos are stored in `/public/temp-media/`
 * and prefixed with the common identifier `TEMP_MEDIA_`.
 *
 * HOW TO REMOVE ALL TEMPORARY MEDIA LATER:
 *   1. Delete the folder `public/temp-media/` (or delete files matching `TEMP_MEDIA_*`).
 *   2. Replace the paths below in `TEMP_MEDIA_ASSETS` with your final assets.
 * ============================================================================
 */

export const TEMP_MEDIA_CODE = 'TEMP_MEDIA_';

export const TEMP_MEDIA_ASSETS = {
  heroFilm: {
    code: 'TEMP_MEDIA_hero-film',
    type: 'video',
    src: '/temp-media/TEMP_MEDIA_hero-film.webm',
    poster: '/temp-media/TEMP_MEDIA_hero-facade.jpg',
    alt: 'The Park Hotel limestone courtyard facade at twilight',
  },
  heroFacade: {
    code: 'TEMP_MEDIA_hero-facade',
    type: 'image',
    src: '/temp-media/TEMP_MEDIA_hero-facade.jpg',
    alt: 'The Park Hotel travertine colonnade and reflecting pool at twilight',
  },
  lobbyAtrium: {
    code: 'TEMP_MEDIA_lobby-atrium',
    type: 'image',
    src: '/temp-media/TEMP_MEDIA_lobby-atrium.jpg',
    alt: 'Double-height limestone reception hall and quiet reading lounge',
  },
  suitePenthouse: {
    code: 'TEMP_MEDIA_suite-penthouse',
    type: 'image',
    src: '/temp-media/TEMP_MEDIA_suite-penthouse.jpg',
    alt: 'The Park Penthouse Suite overlooking the private park canopy',
  },
  suiteGarden: {
    code: 'TEMP_MEDIA_suite-garden',
    type: 'image',
    src: '/temp-media/TEMP_MEDIA_suite-garden.jpg',
    alt: 'The Walled Garden Pavilion opening onto a stone terrace',
  },
  diningRoom: {
    code: 'TEMP_MEDIA_dining-room',
    type: 'image',
    src: '/temp-media/TEMP_MEDIA_dining-room.jpg',
    alt: 'L’Orangerie dining room with walnut slats and candlelight',
  },
  spaBath: {
    code: 'TEMP_MEDIA_spa-bath',
    type: 'image',
    src: '/temp-media/TEMP_MEDIA_spa-bath.jpg',
    alt: 'Subterranean carved basalt thermal bath with natural daylight shafts',
  },
};
