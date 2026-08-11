import { SOCIAL_PLATFORMS, type SocialLink } from "@/lib/firebase/types";
import { cn } from "@/lib/utils";

function linkLabel(link: SocialLink) {
  if (link.platform === "other") {
    return link.label.trim() || "Website";
  }
  return SOCIAL_PLATFORMS.find((p) => p.key === link.platform)?.label ?? link.label;
}

export function SocialLinks({
  links,
  variant = "light",
  className,
}: {
  links: SocialLink[];
  variant?: "light" | "dark";
  className?: string;
}) {
  const visible = links.filter((link) => link.url.trim());
  if (visible.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      {visible.map((link, index) => (
        <a
          key={`${link.platform}-${index}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
            variant === "dark"
              ? "border-white/10 bg-white/5 text-slate-300 hover:border-orange-500/40 hover:text-orange-400"
              : "border-slate-200 text-slate-700 hover:border-orange-300 hover:text-orange-600",
          )}
        >
          {linkLabel(link)}
        </a>
      ))}
    </div>
  );
}
