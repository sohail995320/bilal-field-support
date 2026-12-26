import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export default function DirectionArrow({ size = 18 }: { size?: number }) {
  const { isArabic } = useLanguage();
  const Icon = isArabic ? ArrowLeft : ArrowRight;
  return <Icon size={size} aria-hidden="true" />;
}
