/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // Old résumé links keep working and now serve the current résumé.
    return ['/RESUME.pdf', '/Autriz_Resume.pdf'].map((source) => ({
      source,
      destination: '/Mark_Neil_Autriz_Resume.pdf',
      permanent: false,
    }));
  },
};

module.exports = nextConfig;
