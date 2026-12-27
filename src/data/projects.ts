import { getCollection } from 'astro:content';

// One order for every surface: Home, Portfolio, Next project and Start search.
const ordered = (await getCollection('projects')).sort((a, b) => a.data.featuredOrder - b.data.featuredOrder);

export const projects = ordered.filter(({ data }) => !data.archived);
export const archivedProjects = ordered.filter(({ data }) => data.archived);
export const leadProjects = projects.slice(0, 2);
export const moreProjects = projects.slice(2);
