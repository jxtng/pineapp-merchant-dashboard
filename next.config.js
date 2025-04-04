module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com'
      },
      {
        protocol: 'https',
        hostname: 'placehold.co'
      },
      {
        protocol: 'https',
        hostname: 'example.com' 
      }
    ],
    domains: ['localhost'],
    unoptimized: true
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none';",
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
  experimental: {
    urlImports: [
      'https://cdn.jsdelivr.net/npm/@undecaf/zbar-wasm@0.9.15/dist/main.js',
      'https://cdn.jsdelivr.net/npm/@undecaf/zbar-wasm@0.9.15/dist/_polyfill-node.module-1c314718.js',
      'https://cdn.jsdelivr.net/npm/@undecaf/zbar-wasm@0.9.15/dist/',
    ],
  },
};
