/** @type {import('next').NextConfig} */

function getSupabaseHostname() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  } catch {
    // Safe fallback: allow only Supabase-hosted images when the env var is missing
    return '*.supabase.co'
  }
}

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: getSupabaseHostname(),
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/pricing',
        destination: '/',
        permanent: false,
      },
      {
        source: '/pricing.html',
        destination: '/',
        permanent: false,
      },
    ]
  },
}
module.exports = nextConfig
