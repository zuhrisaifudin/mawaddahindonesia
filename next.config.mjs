/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["*.e2b.app"],
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
