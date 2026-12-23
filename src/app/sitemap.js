import { createClient } from '@supabase/supabase-js'

const SITE_URL = 'https://kareemrezk.cv'

function toLastModified(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? new Date() : value
  }

  if (typeof value === 'string' && value.trim()) {
    const trimmed = value.trim()
    const hasTimezone = /(Z|[+-]\d{2}:?\d{2})$/i.test(trimmed)
    const date = new Date(hasTimezone ? trimmed : `${trimmed}Z`)
    return Number.isNaN(date.getTime()) ? new Date() : date
  }

  return new Date()
}

export default async function sitemap() {
  const staticUrls = [
    {
      url: SITE_URL,
      lastModified: toLastModified(new Date()),
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: toLastModified(new Date()),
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
        lastModified: toLastModified(project.updated_at),
      }))

    return [...staticUrls, ...projectUrls]
  } catch {
    return staticUrls
  }
}
