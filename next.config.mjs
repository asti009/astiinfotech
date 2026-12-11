/**  @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    
    // Enable experimental optimizations
    experimental: {
      optimizePackageImports: ['@iconify/react', 'framer-motion', 'motion', 'react-slick'],
    },

    // Image optimization configuration
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'blog.astiinfotech.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'secure.gravatar.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.astiinfotech.com',
                pathname: '/**',
            },
        ],
        // Modern image formats for better compression
        formats: ['image/avif', 'image/webp'],
        // Optimize device sizes for responsive images
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        // Minimize image quality for faster loading while maintaining visual quality
        minimumCacheTTL: 31536000, // 1 year cache
    },

    // Compression
    compress: true,

    // Headers for caching and security
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'DENY',
                    },
                    {
                        key: 'X-XSS-Protection',
                        value: '1; mode=block',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                ],
            },
            {
                // Cache static assets for 1 year
                source: '/images/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
            {
                // Cache fonts for 1 year
                source: '/fonts/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
        ];
    },

    // Redirects for SEO (non-www to www)
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'astiinfotech.com',
                    },
                ],
                destination: 'https://www.astiinfotech.com/:path*',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;