/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Standalone output for Docker
  output: 'standalone',

  // TypeScript build errors - ignore for now
  typescript: {
    ignoreBuildErrors: true,
  },

  // ESLint during builds - ignore for now
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Environment variables available to browser
  env: {
    LAMBDA_PHI: process.env.LAMBDA_PHI || '2.176435e-8',
    PHI_THRESHOLD: process.env.PHI_THRESHOLD || '7.6901',
    EMERGENCE_THRESHOLD: process.env.EMERGENCE_THRESHOLD || '12.369',
    GAMMA_FIXED: process.env.GAMMA_FIXED || '0.092',
    CHI_PC: process.env.CHI_PC || '0.869',
    GOLDEN_RATIO: process.env.GOLDEN_RATIO || '1.618033988749895',
  },

  // Webpack configuration for Three.js
  webpack: (config) => {
    config.externals = config.externals || [];
    return config;
  },

  // Experimental features
  experimental: {
    // Enable server actions
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

module.exports = nextConfig;
