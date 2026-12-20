import type { CollectionConfig } from "payload";
import { ROLES_OPTIONS } from "../util/options";
import { isAdmin } from "../util/predicates";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    plural: { en: "Users", ru: "Пользователи" },
  },
  admin: {
    useAsTitle: "email",
    description: "Администраторы cms системы",
  },
  auth: true,
  access: {
    read: async ({ req }) => {
      const { user } = req;
      if (!user) return false;
      return isAdmin(user.role);
    },
    create: async ({ req }) => {
      const { user } = req;
      if (!user) return false;
      return isAdmin(user.role);
    },
    update: async ({ req, id }) => {
      const { user } = req;
      if (!user || user.id === id) return false;
      return isAdmin(user.role);
    },
    delete: async ({ req, id }) => {
      const { user } = req;
      if (!user || user.id === id) return false;
      return isAdmin(user.role);
    },
  },
  fields: [
    {
      name: "role",
      type: "select",
      label: { en: "Role", ru: "Роль" },
      options: ROLES_OPTIONS,
      // todo: сделать обязательным, когда всем назначу роли
      // required: true,
    },
  ],
  trash: true,
  disableBulkEdit: true,
};
