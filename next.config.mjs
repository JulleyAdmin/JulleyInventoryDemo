import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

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
    '@radix-ui/react-*': {
      transform: '@radix-ui/{{matches}}/dist/index.js',
    },
  },
  // Webpack optimizations
  webpack: (config, { dev, isServer }) => {
    // Ensure path aliases are resolved correctly
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname),
    }
    // Optimize for development
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 5000, // Reduced from 1000ms to 5000ms to prevent aggressive recompilation
        aggregateTimeout: 500,
        ignored: ['**/node_modules', '**/.git', '**/.next', '**/dev.log', '**/server.log'],
      }
      config.cache = {
        type: 'memory',
      }
      // Enhanced chunk loading for better performance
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
              chunks: 'initial',
            },
            // Separate chunk for UI components
            radixui: {
              test: /[\\/]node_modules[\\/]@radix-ui[\\/]/,
              name: 'radix-ui',
              priority: 10,
              chunks: 'all',
            },
            // Separate chunk for icons
            lucide: {
              test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
              name: 'lucide-icons',
              priority: 5,
              chunks: 'all',
            },
            // Separate chunk for data processing
            utils: {
              test: /[\\/](lib|utils)[\\/]/,
              name: 'utils',
              priority: 0,
              chunks: 'all',
              minSize: 0,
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