import { GlobalConfig } from "payload";

export const TournamentTable: GlobalConfig = {
  slug: "tournament-table",
  label: { en: "Tournament table", ru: "Турнирная таблица" },
  fields: [
    {
      name: "divisions",
      type: "array",
      label: { en: "Divisions", ru: "Дивизионы" },
      labels: {
        singular: { en: "division", ru: "дивизион" },
        plural: { en: "divisions", ru: "дивизионы" },
      },
      admin: {
        components: { RowLabel: "/globals/TournamentTable/ui/DivisionRowLabel.tsx" },
        initCollapsed: true,
      },
      fields: [
        {
          name: "divisionName",
          type: "text",
          label: { en: "Division name", ru: "Имя дивизиона" },
          required: true,
          unique: true,
        },
        {
          name: "subgroups",
          type: "array",
          label: { en: "Subgroups", ru: "Подгруппы" },
          labels: {
            singular: { en: "subgroup", ru: "подгруппа" },
            plural: { en: "subgroups", ru: "подгруппы" },
          },
          admin: {
            components: { RowLabel: "/globals/TournamentTable/ui/SubgroupRowLabel.tsx" },
            initCollapsed: true,
          },
          fields: [
            {
              name: "subgroupName",
              type: "text",
              label: { en: "Subgroup name", ru: "Имя подгруппы" },
              required: true,
            },
            {
              name: "teamResults",
              type: "array",
              label: { en: "Teams results", ru: "Командные результаты" },
              labels: {
                singular: { en: "team result", ru: "командные результат" },
                plural: { en: "team results", ru: "командные результаты" },
              },
              admin: {
                components: { RowLabel: "/globals/TournamentTable/ui/TeamResultRowLabel.tsx" },
                initCollapsed: true,
              },
              fields: [
                {
                  name: "teamName",
                  type: "text",
                  required: true,
                },
                {
                  name: "score",
                  type: "number",
                  required: true,
                },
                {
                  name: "coach",
                  type: "relationship",
                  relationTo: "coaches",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
