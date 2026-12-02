import Image from "next/image";
import { BRAND } from "@/lib/brand";

type AmelieaLogoProps = {
  size?: number;
  className?: string;
  decorative?: boolean;
};

export function AmelieaLogo({
  size = 60,
  className,
  decorative = false,
}: AmelieaLogoProps) {
  return (
    <Image
      src="/img/logo/logo.png?v=transparent"
      alt={decorative ? "" : BRAND.displayName}
      width={size}
      height={size}
      aria-hidden={decorative ? true : undefined}
      unoptimized
      className={`bg-transparent object-contain ${className ?? ""}`}
    />
  );
}
