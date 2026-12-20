import { User } from "../../payload-types";

export const isAdmin = (role: User["role"]): role is "admin" => role === "admin";

export const isContentManager = (role: User["role"]): role is "contentManager" =>
  role === "contentManager";
