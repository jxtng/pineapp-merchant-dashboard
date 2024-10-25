module.exports = {
  images: {
    domains: ['res.cloudinary.com'],
  },
  async headers() {
    return [
      {
        source: '/(.*)', // This applies the CSP to all routes
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none';", // Example CSP rule
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY', // Deny framing via X-Frame-Options
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff', // Prevent MIME-type sniffing for added security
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
