"use client";

import { LoaderCircle, type LucideIcon } from "lucide-react";

/** A button's icon that turns into a spinner of the same size while its action is under way, so nothing moves. */
export function PendingIcon({ icon: Icon, pending, className = "size-4" }: { icon: LucideIcon; pending: boolean; className?: string }) {
  return pending ? (
    <LoaderCircle className={`${className} shrink-0 animate-spin motion-reduce:animate-none`} aria-hidden />
  ) : (
    <Icon className={`${className} shrink-0`} aria-hidden />
  );
}
