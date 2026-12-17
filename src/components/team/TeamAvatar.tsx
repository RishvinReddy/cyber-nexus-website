import Image from "next/image";
import { getInitials } from "@/components/team/teamUtils";
import { cn } from "@/lib/utils";

interface TeamAvatarProps {
  name: string;
  designation: string;
  photoUrl?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

export function TeamAvatar({
  name,
  designation,
  photoUrl,
  sizes,
  className,
  priority = false,
}: TeamAvatarProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated",
        className
      )}
    >
      {photoUrl ? (
        <Image
          src={photoUrl}
          alt={`${name}, ${designation}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col items-center justify-center gap-2.5"
        >
          <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
          <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-border-emphasis bg-bg-secondary font-mono text-lg font-semibold tracking-wider text-accent-ink shadow-sm">
            {getInitials(name)}
          </span>
          <span className="relative rounded-full border border-border-subtle bg-bg-secondary/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
            Profile Initials
          </span>
        </div>
      )}
    </div>
  );
}
