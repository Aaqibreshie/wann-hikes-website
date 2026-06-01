import { defineField, defineType } from "sanity";
import { PackageIcon } from "@sanity/icons";

export const gearItem = defineType({
  name: "gearItem",
  title: "Gear Inventory",
  type: "document",
  icon: PackageIcon as any,
  fields: [
    defineField({
      name: "name",
      title: "Gear Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "type",
      title: "Listing Type",
      type: "string",
      options: {
        list: [
          { title: "For Rent", value: "rent" },
          { title: "For Sale", value: "buy" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (₹)",
      type: "number",
      description: "Price per day if rental, or total price if for sale.",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Gear Photo",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "features",
      title: "Key Features",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g., 'Waterproof', '-10°C Rated', 'Ultralight'",
    }),
  ],
});
