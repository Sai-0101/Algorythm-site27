import { cn } from "@/lib/utils"

export interface SectionHeadingProps {
  title: string
  description?: string
  className?: string
}

export default function SectionHeading({ title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 data-cursor-text className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-paper sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p data-cursor-text className="mt-4 text-[15px] leading-relaxed text-paper/60 sm:text-base">{description}</p>
      )}
    </div>
  )
}
