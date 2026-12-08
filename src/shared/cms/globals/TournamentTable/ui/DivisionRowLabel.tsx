"use client";

import { useRowLabel } from "@payloadcms/ui";

export default function DivisionRowLabel() {
  const { data } = useRowLabel<{ divisionName?: string }>();
  const label = data.divisionName;
  return <span>{label}</span>;
}
