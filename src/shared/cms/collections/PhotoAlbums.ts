import { CollectionConfig } from "payload";
import { hasAdminAccess } from "../util/predicates";

export const PhotoAlbums: CollectionConfig = {
  slug: "photo-albums",
  labels: {
    plural: { en: "Photo albums", ru: "Фотоальбомы" },
  },
  admin: {
    description: "Коллекция фотоальбомов",
  },
  access: {
    read: hasAdminAccess,
    create: hasAdminAccess,
    update: hasAdminAccess,
    delete: hasAdminAccess,
  },
  fields: [
    {
      name: "thumbnail",
      type: "upload",
      relationTo: "media",
      label: { en: "Thumbnail", ru: "Обложка" },
      required: true,
    },
    {
      name: "albumName",
      type: "text",
      maxLength: 30,
      label: { en: "Album Name", ru: "Название альбома" },
      required: true,
    },
    {
      name: "albumDate",
      type: "date",
      label: { en: "Album Date", ru: "Дата альбома" },
      required: true,
    },
    {
      name: "link",
      type: "text",
      label: "Ссылка на альбом",
      required: true,
    },
  ],
};
