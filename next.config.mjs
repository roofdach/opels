import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'echocheatscc.mysellauth.com',
        pathname: '/storage/images/**',
      },
    ],
  },
  webpack: (config) => {
    // Fix module resolution to use the project's node_modules
    config.resolve.modules = [
      path.resolve(__dirname, 'node_modules'),
      ...(config.resolve.modules || []),
    ];
    
    // Add loader for video files
    config.module.rules.push({
      test: /\.(mp4|webm|ogg)$/i,
      use: [
        {
          loader: 'file-loader',
          options: {
            publicPath: '/_next/static/media/',
            outputPath: 'static/media/',
            name: '[name].[hash].[ext]',
          },
        },
      ],
    });
    
    return config;
  },
};

export default nextConfig;
