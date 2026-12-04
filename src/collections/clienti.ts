import type { CollectionConfig } from "payload";

export const clienti: CollectionConfig = {
  slug: "clienti",
  labels: { singular: "Client", plural: "Clienți" },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["nume", "email", "telefon", "createdAt"],
  },
  auth: false, // autentificare custom (nu Payload auth)
  fields: [
    {
      name: "nume",
      type: "text",
      required: true,
    },
    { name: "email", type: "email", required: true, unique: true, index: true },
    { name: "telefon", type: "text" },
    {
      name: "parolaHash",
      type: "text",
      access: { read: () => false }, // niciodată expusă
      admin: { hidden: true, readOnly: true },
    },
    {
      name: "adresaImplicita",
      type: "group",
      fields: [
        { name: "adresa", type: "text" },
        { name: "bloc", type: "text" },
        { name: "apartament", type: "text" },
        { name: "oras", type: "text" },
        { name: "judet", type: "text" },
        { name: "codPostal", type: "text" },
      ],
    },
    {
      name: "facturare",
      type: "group",
      fields: [
        { name: "peFirma", type: "checkbox" },
        { name: "denumire", type: "text" },
        { name: "cui", type: "text" },
        { name: "adresa", type: "text" },
        { name: "judet", type: "text" },
        { name: "codPostal", type: "text" },
        { name: "registruComert", type: "text" },
        { name: "iban", type: "text" },
      ],
    },
    { name: "newsletter", type: "checkbox", defaultValue: false },
  ],
};
