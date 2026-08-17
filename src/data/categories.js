/**
 * Canonical product categories. Drives the Products page filter, the home
 * page Product Categories section, and product card grouping. Both display
 * label and description come from the translation files.
 */

const categories = [
  {
    id: 'gym-fitness',
    labelKey: 'categories.gymFitness',
    descriptionKey: 'categories.gymFitnessDesc',
  },
  {
    id: 'playground',
    labelKey: 'categories.playground',
    descriptionKey: 'categories.playgroundDesc',
  },
  {
    id: 'industrial',
    labelKey: 'categories.industrial',
    descriptionKey: 'categories.industrialDesc',
  },
  {
    id: 'sports',
    labelKey: 'categories.sports',
    descriptionKey: 'categories.sportsDesc',
  },
  {
    id: 'flooring-systems',
    labelKey: 'categories.flooringSystems',
    descriptionKey: 'categories.flooringSystemsDesc',
  },
];

export default categories;
