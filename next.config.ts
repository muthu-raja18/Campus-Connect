/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true, // 👈 enable static export
  eslint: {
    ignoreDuringBuilds: true, // ✅ optional: disable linting on build
  },
};

module.exports = nextConfig;
