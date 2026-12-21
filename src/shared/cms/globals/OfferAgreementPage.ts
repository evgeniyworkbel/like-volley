import { GlobalConfig } from "payload";
import { hasAdminAccess } from "../util/predicates";

export const OfferAgreementPage: GlobalConfig = {
  slug: "offer-agreement",
  label: { en: "Offer agreement", ru: "Договор оферты" },
  access: {
    read: hasAdminAccess,
    update: hasAdminAccess,
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: { en: "Title", ru: "Заголовок" },
      required: true,
    },
    {
      name: "content",
      type: "richText",
      label: { en: "Content", ru: "Контент" },
      required: true,
    },
  ],
};
