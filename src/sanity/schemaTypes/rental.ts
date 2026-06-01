import { defineField, defineType } from "sanity";
import { PackageIcon } from "@sanity/icons";

export const rental = defineType({
  name: "rental",
  title: "Gear Rentals",
  type: "document",
  icon: PackageIcon as any,
  fields: [
    defineField({
      name: "userEmail",
      title: "Customer Email Address",
      type: "string",
      description: "Must EXACTLY match the email they use to log in.",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "gear",
      title: "Rented Gear",
      type: "reference",
      to: [{ type: "gearItem" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "quantity",
      title: "Quantity",
      type: "number",
      initialValue: 1,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "status",
      title: "Rental Status",
      type: "string",
      options: {
        list: [
          { title: "Reserved", value: "reserved" },
          { title: "Paid", value: "paid" },
          { title: "Returned", value: "returned" },
        ],
      },
      initialValue: "reserved",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "userEmail",
      subtitle: "gear.name",
      media: "gear.image"
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      return {
        title: title,
        subtitle: `Gear: ${subtitle}`,
        media: media
      };
    }
  },
});
