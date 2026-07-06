"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { ExperienceCategory } from "@/types/experience";

const CATEGORY_FALLBACKS: Record<ExperienceCategory, string> = {
  Adventure: "/images/adventure.svg",
  Culture: "/images/culture.svg",
  Food: "/images/food.svg",
  Nature: "/images/nature.svg",
  Wellness: "/images/wellness.svg",
};

interface ExperienceImageProps {
  src: string;
  alt: string;
  category: ExperienceCategory;
  sizes: string;
  priority?: boolean;
}

export function ExperienceImage({
  src,
  alt,
  category,
  sizes,
  priority = false,
}: ExperienceImageProps) {
  const fallbackSrc = useMemo(() => CATEGORY_FALLBACKS[category], [category]);
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <Image
      src={currentSrc}
      alt={alt}
      fill
      className="object-cover"
      sizes={sizes}
      priority={priority}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
