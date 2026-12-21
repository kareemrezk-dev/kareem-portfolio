import { createClient } from '@supabase/supabase-js'

const SITE_URL = 'https://kareem-portfolio-lilac.vercel.app'

export default async function sitemap() {
  const staticUrls = [
    {
      url: SITE_URL,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: new Date(),
    },
  ]

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) return staticUrls

  try {
    const supabase = createClient(supabaseUrl, supabaseKey)
    const { data: projects, error } = await supabase
      .from('projects')
      .select('slug, updated_at')

    if (error || !projects) return staticUrls

    const projectUrls = projects
      .filter((project) => project.slug)
      .map((project) => ({
        url: `${SITE_URL}/work/${project.slug}`,
        lastModified: project.updated_at || new Date(),
      }))

    return [...staticUrls, ...projectUrls]
  } catch {
    return staticUrls
  }
}
