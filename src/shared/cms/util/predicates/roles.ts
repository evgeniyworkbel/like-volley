import { Access } from "payload";
import { User } from "../../payload-types";

export const isAdmin = (role: User["role"]): role is "admin" => role === "admin";

export const isContentManager = (role: User["role"]): role is "contentManager" =>
  role === "contentManager";

export const hasAdminAccess: Access = ({ req }) => {
  const { user } = req;
  if (!user) return false;
  return isAdmin(user.role);
};

export const hasContentManagerAccess: Access = ({ req }) => {
  const { user } = req;
  if (!user) return false;
  return isContentManager(user.role);
};

export const hasAdminOrContentManagerAccess: Access = ({ req }) => {
  const { user } = req;
  if (!user) return false;
  return isAdmin(user.role) || isContentManager(user.role);
};
