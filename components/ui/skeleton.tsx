import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted/50", className)}
      style={{ backgroundColor: 'rgba(212, 160, 23, 0.05)' }}
      {...props}
    />
  )
}

export { Skeleton }
