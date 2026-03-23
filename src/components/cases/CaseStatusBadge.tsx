"use client";

import { CaseStatus } from "@/types";
import { Badge } from "@/components/common/Badge";

const STATUS_MAP = {
  [CaseStatus.OPEN]: { label: "مفتوحة", variant: "info" as const },
  [CaseStatus.IN_PROGRESS]: {
    label: "قيد التقاضي",
    variant: "warning" as const,
  },
  [CaseStatus.ON_HOLD]: { label: "معلقة", variant: "default" as const },
  [CaseStatus.CLOSED]: { label: "مغلقة", variant: "success" as const },
};

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  const config = STATUS_MAP[status] || {
    label: "غير معروف",
    variant: "default",
  };

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
