import type { CollectionConfig } from "payload";
import { hasAdminOrContentManagerAccess } from "../util/predicates";

export const PostCategories: CollectionConfig = {
  slug: "post-categories",
  labels: {
    plural: { en: "Posts categories", ru: "Категории постов" },
  },
  admin: {
    description: "Категории постов",
    useAsTitle: "label",
  },
  access: {
    read: hasAdminOrContentManagerAccess,
    create: hasAdminOrContentManagerAccess,
    update: hasAdminOrContentManagerAccess,
    delete: hasAdminOrContentManagerAccess,
  },
  fields: [
    {
      name: "label",
      type: "text",
      label: { en: "Post category", ru: "Категория поста" },
      required: true,
      unique: true,
    },
  ],
  disableBulkEdit: true,
};
