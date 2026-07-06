import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "color",
  className,
  href = "#top",
  width = 132,
}: {
  variant?: "white" | "color";
  className?: string;
  href?: string;
  width?: number;
}) {
  const src = variant === "white" ? "/logos/hca-white.svg" : "/logos/hca-color.svg";
  return (
    <Link
      href={href}
      aria-label="HCA Healthcare UK - home"
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src={src}
        alt="HCA Healthcare UK"
        width={width}
        height={Math.round((width / 161) * 46)}
        priority
        className="h-auto w-auto"
        style={{ width }}
      />
    </Link>
  );
}
