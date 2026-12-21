import { CollectionConfig } from "payload";
import { hasAdminAccess } from "../util/predicates";

export const Advantages: CollectionConfig = {
  slug: "advantages",
  labels: {
    plural: { en: "Advantages", ru: "Преимущества" },
  },
  admin: {
    description: "Секция преимуществ",
  },
  access: {
    read: hasAdminAccess,
    create: hasAdminAccess,
    update: hasAdminAccess,
    delete: hasAdminAccess,
  },
  fields: [
    {
      name: "score",
      type: "number",
      label: { en: "Score", ru: "Числовая оценка" },
      required: true,
    },
    {
      name: "showPlus",
      type: "checkbox",
      label: { en: "Show plus", ru: "Показывать плюс" },
      defaultValue: false,
    },
    {
      name: "title",
      type: "text",
      label: { en: "Title", ru: "Заголовок" },
      required: true,
    },
    {
      name: "subtitle",
      type: "text",
      label: { en: "Subtitle", ru: "Подзаголовок" },
      required: true,
    },
  ],
  orderable: true,
  disableBulkEdit: true,
};
