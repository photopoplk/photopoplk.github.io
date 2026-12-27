/**
 * gallery.json with captions, alt text and category names in the page's
 * language. Photos, order and categories always come from gallery.json; the
 * translations live under `gallery:` in src/i18n/config.si.yaml / .ta.yaml.
 */
import galleryData from '../data/gallery.json';
import { galleryOverlay, overlay } from './config';
import type { Lang } from '../i18n';

export type Gallery = typeof galleryData;

export function getGallery(lang: Lang): Gallery {
  return overlay(galleryData, galleryOverlay(lang));
}
