import React, { useEffect } from 'react';
import { seoDefaults, SITE_URL, pages } from '@/content/seoContent';

// Small helper to set or update a meta tag by attribute key/value.
function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Applies page-level SEO metadata to the document head.
 * @param {string} pageKey - key into seoContent.pages (e.g. 'home', 'about')
 */
export default function Seo({ pageKey = 'home' }) {
  const page = pages[pageKey] || pages.home;
  const merged = { ...seoDefaults, ...page };
  const url = `${SITE_URL}${page.path || '/'}`;

  useEffect(() => {
    document.title = merged.title;
    setMeta('name', 'description', merged.description);
    setMeta('name', 'keywords', merged.keywords);
    setMeta('name', 'author', `National Council of Asian Indian Associations (NCAIA)`);
    setMeta('name', 'theme-color', merged.themeColor);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');

    // Open Graph
    setMeta('property', 'og:site_name', merged.siteName);
    setMeta('property', 'og:title', merged.title);
    setMeta('property', 'og:description', merged.description);
    setMeta('property', 'og:type', merged.type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', merged.image);
    setMeta('property', 'og:image:alt', merged.imageAlt);
    setMeta('property', 'og:locale', merged.locale);

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', merged.title);
    setMeta('name', 'twitter:description', merged.description);
    setMeta('name', 'twitter:image', merged.image);
    setMeta('name', 'twitter:image:alt', merged.imageAlt);

    // Canonical
    setLink('canonical', url);
  }, [merged.title, merged.description, merged.keywords, merged.image, url]);

  return null;
}