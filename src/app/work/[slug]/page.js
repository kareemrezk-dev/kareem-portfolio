import { createClient } from '@supabase/supabase-js';
import ProjectDetail from '../../../components/ProjectDetail';

export const revalidate = 60;

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function getProject(slug) {
  if (!supabaseUrl || !supabaseKey) return null;
  const supabase = createClient(supabaseUrl, supabaseKey);
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) return null;
  return data;
}

async function getOrderedProjects() {
  if (!supabaseUrl || !supabaseKey) return [];
  const supabase = createClient(supabaseUrl, supabaseKey);
  const { data, error } = await supabase
    .from('projects')
    .select('slug, title, title_ar, order_index')
    .order('order_index', { ascending: true });

  if (error || !data) return [];
  return data;
}

function getNextProject(projects, slug) {
  if (!projects || projects.length < 2) return null;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) return null;
  return projects[(index + 1) % projects.length];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Kareem Rezk`,
    description:
      project.description || `${project.title} — a project by Kareem Rezk`,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getProject(slug),
    getOrderedProjects(),
  ]);
  const nextProject = getNextProject(projects, slug);

  return <ProjectDetail project={project} nextProject={nextProject} />;
}
