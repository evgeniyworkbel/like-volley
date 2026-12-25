import type { CollectionConfig } from "payload";
import { hasAdminOrContentManagerAccess } from "../util/predicates";

export const Media: CollectionConfig = {
  slug: "media",
  upload: { bulkUpload: false },
  labels: {
    plural: { en: "Media", ru: "Медиа" },
  },
  access: {
    // read нельзя ограничивать, т.к. обычные юзеры не смогут видеть медиа непосредственно на сайте
    read: () => true,
    create: hasAdminOrContentManagerAccess,
    update: hasAdminOrContentManagerAccess,
    delete: hasAdminOrContentManagerAccess,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: {
        en: "Description what is shown at image (for seo)",
        ru: "Описание того, что изображено на картинке (для seo)",
      },
      admin: {
        description:
          "Как правильно написать alt текст для картинки https://doka.guide/html/alt/#osnovnye-pravila-zapolneniya",
      },
      required: true,
    },
  ],
};
