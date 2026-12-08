"use client";

import { useRowLabel } from "@payloadcms/ui";

export default function SubgroupRowLabel() {
  const { data } = useRowLabel<{ subgroupName?: string }>();
  const label = data.subgroupName;
  return <span>{label}</span>;
}
