"use client";

import { useRowLabel } from "@payloadcms/ui";

export default function TeamResultRowLabel() {
  const { data } = useRowLabel<{ teamName?: string }>();
  const label = data.teamName;
  return <span>{label}</span>;
}
