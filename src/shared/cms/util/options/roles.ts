import { Option } from "@/shared/types";
import { OptionObject } from "payload";

type Roles = "admin" | "contentManager";

export const ROLES_MAP = {
  admin: { label: "Администратор", value: "admin" },
  contentManager: { label: "Контент-менеджер", value: "contentManager" },
} as const satisfies Record<Roles, Option<Roles>>;

export const ROLES_OPTIONS = Object.values(ROLES_MAP) satisfies Array<OptionObject>;
