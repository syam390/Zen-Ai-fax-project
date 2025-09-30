import { Badge } from "@/components/ui/badge";
import type { Referral } from "@/lib/types";
import { CheckCircle, Clock, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type ReferralStatusBadgeProps = {
  status: Referral["status"];
};

export function ReferralStatusBadge({ status }: ReferralStatusBadgeProps) {
  const statusConfig = {
    Processed: {
      label: "Processed",
      icon: <CheckCircle className="h-3 w-3" />,
      className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800",
    },
    Pending: {
      label: "Pending",
      icon: <Clock className="h-3 w-3" />,
      className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    },
    Error: {
      label: "Error",
      icon: <XCircle className="h-3 w-3" />,
      className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
    },
  };

  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={cn("flex items-center gap-1.5 w-fit", config.className)}
    >
      {config.icon}
      {config.label}
    </Badge>
  );
}
