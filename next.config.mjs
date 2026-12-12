import nextMDX from '@next/mdx';

const withMDX = nextMDX({ extension: /\.mdx?$/ });

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/asesoria/index.html' }],
      afterFiles: [],
      fallback: []
    };
  },
  pageExtensions: ['tsx', 'ts', 'mdx']
};

export default withMDX(nextConfig);

