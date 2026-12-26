import { useLanguage } from "../../i18n/LanguageContext";

type Scene = "site-team" | "warehouse" | "site-cleaning" | "industrial-support";
const descriptions: Record<Scene, [string, string]> = {
  "site-team": ["Illustration of workers in protective equipment coordinating at a construction site", "صورة توضيحية لعمال يرتدون معدات الوقاية أثناء التنسيق في موقع بناء"],
  warehouse: ["Illustration of material handling in an organized warehouse", "صورة توضيحية لمناولة المواد في مستودع منظم"],
  "site-cleaning": ["Illustration of workers cleaning and tidying an industrial site", "صورة توضيحية لعمال ينظفون ويرتبون موقعاً صناعياً"],
  "industrial-support": ["Illustration of workforce support in an industrial workshop", "صورة توضيحية لدعم القوى العاملة في ورشة صناعية"],
};

export default function ServiceImage({ scene, priority = false, sizes = "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 320px" }: { scene: Scene; priority?: boolean; sizes?: string }) {
  const { isArabic } = useLanguage();
  return <img
    src={`/images/${scene}-960.webp`}
    srcSet={`/images/${scene}-640.webp 640w, /images/${scene}-960.webp 960w${scene === "site-team" ? ", /images/site-team-1536.webp 1536w" : ""}`}
    sizes={sizes} width="1536" height="1024"
    alt={descriptions[scene][isArabic ? 1 : 0]}
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : "auto"} decoding="async"
  />;
}
