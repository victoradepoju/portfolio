/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site: `npm run build` writes ./out
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
