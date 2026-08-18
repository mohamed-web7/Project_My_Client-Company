/**
 * Application / use-case data. The `id` is the source of truth and is
 * referenced from products via `applicationIds`. Display copy comes from
 * translation keys; imagery comes from the asset registry.
 *
 * `lead` names the product a visitor should land on from this environment —
 * it closes the journey APPLICATION → ENVIRONMENT → NEED → PRODUCT.
 */

import { img } from './assets.js';

const applications = [
  {
    id: 'gym',
    titleKey: 'applications.items.gym.title',
    summaryKey: 'applications.items.gym.summary',
    bodyKey: 'applications.items.gym.body',
    icon: 'shield',
    image: img.gymShowroom,
    lead: 'gym-rubber-floor-mat',
    productSlugs: ['gym-rubber-floor-mat', 'gym-foam-rubber-floor-mat', 'puzzle-rubber-mat'],
  },
  {
    id: 'playground',
    titleKey: 'applications.items.playground.title',
    summaryKey: 'applications.items.playground.summary',
    bodyKey: 'applications.items.playground.body',
    icon: 'layers',
    image: img.playgroundInstall,
    lead: 'playground-rubber-floor-mat',
    productSlugs: ['playground-rubber-floor-mat', 'epdm-rubber-granules'],
  },
  {
    id: 'sports',
    titleKey: 'applications.items.sports.title',
    summaryKey: 'applications.items.sports.summary',
    bodyKey: 'applications.items.sports.body',
    icon: 'factory',
    image: img.gymFloor,
    lead: 'shooting-range-rubber-mat',
    productSlugs: ['shooting-range-rubber-mat', 'epdm-rubber-granules', 'gym-rubber-floor-mat'],
  },
  {
    id: 'industrial',
    titleKey: 'applications.items.industrial.title',
    summaryKey: 'applications.items.industrial.summary',
    bodyKey: 'applications.items.industrial.body',
    icon: 'truck',
    image: img.warehouse,
    lead: 'imitation-wood-grain-floor-tile',
    productSlugs: ['imitation-wood-grain-floor-tile', 'puzzle-rubber-mat', 'sound-proof-rubber-rolls'],
  },
  {
    id: 'acoustic',
    titleKey: 'applications.items.acoustic.title',
    summaryKey: 'applications.items.acoustic.summary',
    bodyKey: 'applications.items.acoustic.body',
    icon: 'globe',
    image: img.productionLine,
    lead: 'sound-proof-rubber-rolls',
    productSlugs: ['sound-proof-rubber-rolls', 'gym-foam-rubber-floor-mat'],
  },
  {
    id: 'landscaping',
    titleKey: 'applications.items.landscaping.title',
    summaryKey: 'applications.items.landscaping.summary',
    bodyKey: 'applications.items.landscaping.body',
    icon: 'leaf',
    image: img.rubberRolls,
    lead: 'artificial-turf-rubber-mat',
    productSlugs: ['artificial-turf-rubber-mat', 'epdm-rubber-granules'],
  },
];

export default applications;

export function getApplicationById(id) {
  return applications.find((a) => a.id === id) || null;
}
