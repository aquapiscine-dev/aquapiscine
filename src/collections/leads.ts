import type { CollectionConfig } from "payload";

export const leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Lead", plural: "Lead-uri" },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "telefon", "sursa", "status", "createdAt"],
  },
  fields: [
    { name: "nume", type: "text", required: true },
    { name: "telefon", type: "text" },
    { name: "email", type: "email", required: true },
    {
      name: "sursa",
      type: "select",
      required: true,
      options: [
        { label: "Configurator piscină", value: "configurator-piscina" },
        { label: "Contact", value: "contact" },
        { label: "Altul", value: "altul" },
      ],
      defaultValue: "altul",
    },
    {
      name: "configuratie",
      type: "json",
      admin: { description: "Rezumatul configuratorului / al cererii" },
    },
    { name: "mesaj", type: "textarea" },
    {
      name: "consultanta",
      type: "checkbox",
      label: "Clientul dorește consultanță / montaj și contact telefonic",
    },
    {
      name: "status",
      type: "select",
      options: [
        { label: "Nou", value: "nou" },
        { label: "În lucru", value: "in-lucru" },
        { label: "Ofertă trimisă", value: "oferta-trimisa" },
        { label: "Câștigat", value: "castigat" },
        { label: "Pierdut", value: "pierdut" },
      ],
      defaultValue: "nou",
    },
    { name: "notite", type: "textarea", admin: { description: "Notițe interne echipă" } },
  ],
};
