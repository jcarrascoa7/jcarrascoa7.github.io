const isGithubActions = process.env.GITHUB_ACTIONS || false;
const repo = 'jcarrascoa7.github.io'; // Cambia si tu repo tiene otro nombre

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: isGithubActions ? `/${repo}` : '',
  assetPrefix: isGithubActions ? `/${repo}/` : '',
};

export default nextConfig
