const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/**
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
module.exports = (phase) => ({
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/game/thanh-pho-dodo',
        destination: 'https://dodo-game-v2.vercel.app/game/thanh-pho-dodo',
        permanent: false,
      },
      {
        source: '/game/cuoc-doi-tieng-trung',
        destination: 'https://dodo-game-v2.vercel.app/game/thanh-pho-dodo',
        permanent: false,
      },
    ];
  },
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
});
