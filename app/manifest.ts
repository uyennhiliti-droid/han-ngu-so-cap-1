import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Phát triển Hán Ngữ - Sơ cấp 1',
    short_name: 'Hán Ngữ 1',
    description: 'Ứng dụng tự học giáo trình Phát triển Hán Ngữ Sơ cấp 1',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#059669',
    icons: [
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
