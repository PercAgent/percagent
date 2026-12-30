/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: process.env.HUB_BASE_PATH || '',
    images: {
        unoptimized: true,
    },
};

export default nextConfig;