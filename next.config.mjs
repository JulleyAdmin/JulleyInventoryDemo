/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  // WSL2 compatibility
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '127.0.0.1:3000', '0.0.0.0:3000'],
    },
    // Optimize for development
    // optimizeCss: true, // Disabled due to missing critters dependency
    scrollRestoration: true,
    // Improved performance settings
    optimizePackageImports: ['lucide-react', '@radix-ui/react-*', 'date-fns'],
  },
  // Reduce bundle size
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{member}}',
    },
  },
  // Webpack optimizations
  webpack: (config, { dev, isServer }) => {
    // Optimize for development
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 5000, // Reduced from 1000ms to 5000ms to prevent aggressive recompilation
        aggregateTimeout: 500,
        ignored: ['**/node_modules', '**/.git', '**/.next', '**/dev.log', '**/server.log'],
      }
      config.cache = {
        type: 'filesystem',
        buildDependencies: {
          config: [new URL('./next.config.mjs', import.meta.url).pathname],
        },
      }
      // Fix chunk loading issues
      config.optimization = {
        ...config.optimization,
        runtimeChunk: 'single',
        splitChunks: {
          chunks: 'all',
          maxAsyncRequests: 30,
          maxInitialRequests: 30,
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              priority: -10,
              name: 'vendor',
            },
            common: {
              minChunks: 3,
              priority: -30,
              reuseExistingChunk: true,
            },
          },
        },
      }
    }
    return config
  },
  async rewrites() {
    return []
  },
  // Reduce dev server startup time
  poweredByHeader: false,
  generateEtags: false,
}

export default nextConfig