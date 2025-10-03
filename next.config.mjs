/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
    output: 'export',
    images: { unoptimized: true },
    basePath: '/holiday_form_ui',
    assetPrefix: '/holiday_form_ui/',
    trailingSlash: true,
    distDir: 'out/holiday_form_ui'
};

export default nextConfig;
