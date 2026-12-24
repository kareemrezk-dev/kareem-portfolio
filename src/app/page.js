import { createClient } from '@supabase/supabase-js'
import HomePage from '../components/HomePage'

export const revalidate = 60

export const metadata = {
  alternates: {
    canonical: 'https://kareemrezk.cv',
  },
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

async function getProjects() {
  if (!supabaseUrl || !supabaseKey) return []
  const supabase = createClient(supabaseUrl, supabaseKey)
  const { data, error } = await supabase
    .from('projects')
    .select('id, slug, title, title_ar, description, description_ar, tags, skills, cover_image, order_index, featured')
    .order('order_index', { ascending: true })

  if (error) {
    console.error('Error fetching projects:', error)
    return []
  }

  return data || []
}

export default async function Home() {
  const projects = await getProjects()

  return <HomePage projects={projects} />
}
