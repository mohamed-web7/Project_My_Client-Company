/**
 * Application / use-case data. The id is the source of truth and is
 * referenced from products via `applicationIds`. Display labels and
 * descriptions are translation keys.
 */

const applications = [
  { id: 'gym',         titleKey: 'applications.items.gym.title',         summaryKey: 'applications.items.gym.summary',         bodyKey: 'applications.items.gym.body',         icon: 'shield' },
  { id: 'playground',  titleKey: 'applications.items.playground.title',  summaryKey: 'applications.items.playground.summary',  bodyKey: 'applications.items.playground.body',  icon: 'layers' },
  { id: 'sports',      titleKey: 'applications.items.sports.title',      summaryKey: 'applications.items.sports.summary',      bodyKey: 'applications.items.sports.body',      icon: 'factory' },
  { id: 'industrial',  titleKey: 'applications.items.industrial.title',  summaryKey: 'applications.items.industrial.summary',  bodyKey: 'applications.items.industrial.body',  icon: 'truck' },
  { id: 'acoustic',    titleKey: 'applications.items.acoustic.title',    summaryKey: 'applications.items.acoustic.summary',    bodyKey: 'applications.items.acoustic.body',    icon: 'globe' },
  { id: 'landscaping', titleKey: 'applications.items.landscaping.title', summaryKey: 'applications.items.landscaping.summary', bodyKey: 'applications.items.landscaping.body', icon: 'leaf' },
];

export default applications;
