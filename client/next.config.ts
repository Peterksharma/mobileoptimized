import type { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Mobile-specific image optimizations
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
  },
  experimental: {
    ppr: false, // Disable PPR as it's not available in stable version
    optimizeCss: true, // Enable CSS optimization
    optimizePackageImports: ['lucide-react', 'motion'],
  },
  // Enable compression
  compress: true,
  // Enable powered by header removal
  poweredByHeader: false,
  webpack: (config, { dev, isServer }) => {
    // Add bundle analyzer in development
    if (process.env.ANALYZE === 'true') {
      config.plugins.push(
        bundleAnalyzer({
          enabled: true,
          openAnalyzer: false,
        })
      );
    }

    // Production optimizations only
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          maxInitialRequests: 25,
          maxAsyncRequests: 25,
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
              priority: 10,
              enforce: true,
            },
            common: {
              name: 'common',
              minChunks: 2,
              chunks: 'all',
              priority: 5,
              reuseExistingChunk: true,
            },
            // Mobile-specific chunking
            mobile: {
              test: /[\\/]components[\\/](mobile|common)[\\/]/,
              name: 'mobile',
              chunks: 'all',
              priority: 8,
              enforce: true,
            },
            // Separate large libraries
            motion: {
              test: /[\\/]node_modules[\\/]motion[\\/]/,
              name: 'motion',
              chunks: 'all',
              priority: 9,
              enforce: true,
            },
            lucide: {
              test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
              name: 'lucide',
              chunks: 'all',
              priority: 9,
              enforce: true,
            },
          },
        },
        runtimeChunk: 'single',
        minimize: true,
      };
    }

    return config;
  },
};

export default nextConfig;
