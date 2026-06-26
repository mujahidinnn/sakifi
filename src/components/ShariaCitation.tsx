import { BookOpen, MessageCircle, FileText, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ShariaCitation as ShariaCitationType, CitationType } from "@/types";

interface ShariaCitationProps {
  citation: ShariaCitationType;
  className?: string;
}

const TYPE_CONFIG: Record<CitationType, {
  label: string;
  icon: typeof BookOpen;
  borderColor: string;
  bgColor: string;
  badgeBg: string;
  badgeText: string;
  arabicColor: string;
}> = {
  quran: {
    label: "Al-Qur'an",
    icon: BookOpen,
    borderColor: "border-l-emerald-500",
    bgColor: "bg-emerald-50/50",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-800",
    arabicColor: "text-emerald-900",
  },
  hadith: {
    label: "Hadith",
    icon: MessageCircle,
    borderColor: "border-l-amber-500",
    bgColor: "bg-amber-50/50",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-800",
    arabicColor: "text-amber-900",
  },
  fatwa: {
    label: "Fatwa Ulama",
    icon: FileText,
    borderColor: "border-l-purple-500",
    bgColor: "bg-purple-50/50",
    badgeBg: "bg-purple-100",
    badgeText: "text-purple-800",
    arabicColor: "text-purple-900",
  },
  ijma: {
    label: "Ijma'",
    icon: Star,
    borderColor: "border-l-blue-500",
    bgColor: "bg-blue-50/50",
    badgeBg: "bg-blue-100",
    badgeText: "text-blue-800",
    arabicColor: "text-blue-900",
  },
};

export function ShariaCitation({ citation, className }: ShariaCitationProps) {
  const config = TYPE_CONFIG[citation.type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "rounded-r-xl border-l-4 p-5 my-5",
        config.borderColor,
        config.bgColor,
        className
      )}
    >
      {/* Badge */}
      <div className="flex items-center gap-2 mb-3">
        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold", config.badgeBg, config.badgeText)}>
          <Icon className="w-3 h-3" />
          {config.label}
        </span>
        <span className="text-xs text-muted-foreground">{citation.source}</span>
      </div>

      {/* Arabic text */}
      <p className={cn("font-arabic text-2xl sm:text-3xl leading-loose text-right mb-3", config.arabicColor)}>
        {citation.arabicText}
      </p>

      {/* Transliteration */}
      {citation.transliteration && (
        <p className="text-sm text-muted-foreground italic mb-2 leading-relaxed">
          {citation.transliteration}
        </p>
      )}

      {/* Translation */}
      <p className="text-sm text-foreground leading-relaxed font-medium">
        "{citation.translation}"
      </p>

      {/* Narrator / Scholar */}
      {(citation.narrator || citation.scholar) && (
        <p className="mt-2 text-xs text-muted-foreground">
          {citation.narrator ? `Diriwayatkan oleh: ${citation.narrator}` : `Ulama: ${citation.scholar}`}
        </p>
      )}
    </div>
  );
}
