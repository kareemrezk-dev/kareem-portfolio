export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/'], // Keep admin out of search results
    },
    sitemap: 'https://kareemrezk.cv/sitemap.xml',
  }
}
