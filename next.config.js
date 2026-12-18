const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/**
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
module.exports = (phase) => ({
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/game', destination: '/game/thanh-pho-dodo', permanent: true },
      { source: '/game/cuoc-doi-tieng-trung', destination: '/game/thanh-pho-dodo', permanent: true },
    ];
  },
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
});
