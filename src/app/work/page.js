import { createClient } from '@supabase/supabase-js'
import styles from './page.module.css'
import WorkNavbar from '../../components/WorkNavbar'
import WorkHeader from '../../components/WorkHeader'
import WorkGrid from '../../components/WorkGrid'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'

export const revalidate = 60

const workTitle = 'Work — Kareem Rezk'
const workDescription =
  'Selected work by Kareem Rezk, full-stack web developer. Case studies of bilingual websites, stores, and digital products.'

export const metadata = {
  title: workTitle,
  description: workDescription,
  alternates: {
    canonical: 'https://kareemrezk.cv/work',
  },
  openGraph: {
    title: workTitle,
    description: workDescription,
    url: 'https://kareemrezk.cv/work',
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

  if (error || !data) return []
  return data
}

export default async function WorkPage() {
  const projects = await getProjects()

  return (
    <div className={styles.container}>
      <WorkNavbar />

      <WorkHeader />

      <WorkGrid projects={projects} />

      <FloatingWhatsApp />
    </div>
  )
}
