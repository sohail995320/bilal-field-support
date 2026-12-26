# Asset notes

## Owner photo

`src/assets/bilal-ahmad-khan.jpg` is the original user-supplied owner photograph, preserved byte-for-byte. The website serves compressed 480px and 800px WebP derivatives in `public/images/`. Bilal's face, identity and image contents were not changed.

## New service scenes

Four images were created using the built-in image generation tool for this update. They are illustrative scenes, not documentation of Bilal's actual employees, completed projects, customers or affiliations.

| Scene | Website files |
| --- | --- |
| Construction-site coordination | `public/images/site-team-640.webp`, `site-team-960.webp`, `site-team-1536.webp` |
| Warehouse and material handling | `public/images/warehouse-640.webp`, `warehouse-960.webp` |
| Site cleaning and tidying | `public/images/site-cleaning-640.webp`, `site-cleaning-960.webp` |
| General industrial support | `public/images/industrial-support-640.webp`, `industrial-support-960.webp` |

The prompts are included in `image-prompts.json`. Each scene was generated separately with unbranded protective equipment and no named company or client. Visible captions and localized alt text identify the scenes as illustrative.

WebP images use 81 quality for service scenes and 85 for owner derivatives. Responsive sizes are selected through `srcset`; below-the-fold images use lazy loading. Individual WebP assets range from 30,126 to 144,586 bytes. A 1200×630 JPEG derivative of the construction scene is provided as `public/images/social-preview.jpg` for social previews.

## Fonts

- Manrope variable Latin font, Fontsource package 5.3.0.
- Noto Sans Arabic variable Arabic font, Fontsource package 5.3.0.

Both fonts are hosted in `public/fonts/` with their SIL Open Font License files. There are no external font requests. The Arabic font is loaded when needed; Latin characters use Manrope.

## Existing assets

The favicon, Google Search Console verification file, robots.txt, sitemap.xml, Firebase files and owner photo are protected by their original SHA-256 hashes in `preserved-files.json`. The same critical public files are copied into the production build unchanged.
