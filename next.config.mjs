/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow images from Unsplash (used for development placeholders)
  // Replace placeholder URLs with real photography before launch
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
