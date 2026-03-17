import { twMerge } from "tailwind-merge";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  serif?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  serif = false,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div className={twMerge("mb-12", isCenter && "text-center")}>
      {eyebrow && (
        <span className="inline-block mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">
          {eyebrow}
        </span>
      )}
      <h2
        className={twMerge(
          "text-3xl md:text-4xl font-bold",
          serif && "font-serif-display",
          light ? "text-white" : "text-stone-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={twMerge(
            "mt-4 text-lg max-w-2xl",
            isCenter && "mx-auto",
            light ? "text-stone-300" : "text-stone-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
