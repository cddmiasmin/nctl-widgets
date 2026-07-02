import { cn } from "@/lib/utils"
import { FaPills } from "react-icons/fa6";

function Spinner({
  className,
  ...props
}) {
  return (
    <FaPills
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-5 animate-spin text-notion-yellow", className)}
      {...props} />
  );
}

export { Spinner }
