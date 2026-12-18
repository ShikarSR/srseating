import { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import ProductList from '@/assets/jsonData/product/productlist/ProductDetailsData.json';
import BlogData from '@/assets/jsonData/blog/BlogData.json';
import { attachLinkTracking, initAnalytics } from '@/utils/analytics';

const SITE_URL = 'https://srseating.com';

// Public, indexable pages (keep in sync with scripts/generate-sitemap.mjs).
const PUBLIC_PATHS = new Set([
  '/', '/our-story', '/leadership', '/manufacturing', '/sustainability',
  '/cinema', '/auditorium', '/educational-institution', '/hospitality-convention',
  '/defense-government', '/home-theatre', '/product-list', '/wall-of-success',
  '/blog', '/resource', '/photo-gallery', '/contact-us', '/privacy-policy',
  '/terms-conditions',
]);

const productIds = new Set(ProductList.map((p) => String(p.id)));
const blogSlugs = new Set(BlogData.map((b) => String(b.slug).toLowerCase()));

const isIndexable = (path) => {
  if (PUBLIC_PATHS.has(path)) return true;
  let m = path.match(/^\/product-details\/([^/]+)$/);
  if (m) return productIds.has(m[1]);
  m = path.match(/^\/blog\/([^/]+)$/);
  if (m) return blogSlugs.has(decodeURIComponent(m[1]).toLowerCase());
  return false;
};

// Emits a canonical URL for every public page and noindex for everything else
// (404s, unknown product/blog URLs, login/dashboard and test routes).
// Also starts analytics (GA4 enhanced measurement tracks SPA route changes).
const SeoManager = () => {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const indexable = isIndexable(path);

  useEffect(() => {
    initAnalytics();
    return attachLinkTracking();
  }, []);

  return (
    <Helmet>
      {indexable ? (
        <link rel="canonical" href={`${SITE_URL}${path === '/' ? '/' : path}`} />
      ) : (
        <meta name="robots" content="noindex, nofollow" />
      )}
    </Helmet>
  );
};

export default SeoManager;
