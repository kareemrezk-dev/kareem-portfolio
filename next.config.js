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
  async rewrites() {
    return [
      {
        source: '/pricing',
        destination: '/pricing.html',
      },
    ]
  },
}
module.exports = nextConfig
