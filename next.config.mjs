/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  reactCompiler: true,
  experimental: { turbopackRustReactCompiler: true },
};
export default nextConfig;
