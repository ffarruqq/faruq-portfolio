export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fharuq.vercel.app'
).replace(/\/$/, '');

export const defaultOpenGraphImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Faruq Adeyeye portfolio preview',
};
