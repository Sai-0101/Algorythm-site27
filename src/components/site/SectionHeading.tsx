import { cn } from "@/lib/utils"

export interface SectionHeadingProps {
  index: string
  kicker: string
  title: string
  description?: string
  align?: "left" | "center"
  className?: string
}

export default function SectionHeading({
  index,
  kicker,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-amber-300/80">
        <span className="text-white/30">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-amber-300/70 to-transparent" />
        <span>{kicker}</span>
      </div>
      <h2 className="max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
