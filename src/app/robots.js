export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/pricing'], // Keep admin and draft pricing page out of search results
    },
    sitemap: 'https://kareemrezk.cv/sitemap.xml',
  }
}
