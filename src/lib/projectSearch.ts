import type { Project } from '../data';
export function filterProjects(items: Project[], query: string, category: string): Project[] {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(project => (category === 'All' || project.category === category) && words.every(word =>
    [project.title, project.description, project.category, ...project.stack].join(' ').toLocaleLowerCase().includes(word)
  ));
}
