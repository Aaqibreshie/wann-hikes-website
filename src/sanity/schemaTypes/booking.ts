import { defineField, defineType } from "sanity";
import { UserIcon } from "@sanity/icons";

export const booking = defineType({
  name: "booking",
  title: "Trek Bookings",
  type: "document",
  icon: UserIcon as any,
  fields: [
    defineField({
      name: "userEmail",
      title: "Customer Email Address",
      type: "string",
      description: "Must EXACTLY match the email they use to log in via Google/Clerk.",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "trek",
      title: "Booked Trek",
      type: "reference",
      to: [{ type: "upcomingTrek" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Booking Status",
      type: "string",
      options: {
        list: [
          { title: "Pending Payment", value: "pending" },
          { title: "Confirmed", value: "confirmed" },
          { title: "Completed", value: "completed" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },
      initialValue: "pending",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "medicalStatus",
      title: "Medical Form Status",
      type: "string",
      options: {
        list: [
          { title: "Pending Upload", value: "pending" },
          { title: "Under Review", value: "review" },
          { title: "Approved", value: "approved" },
        ],
      },
      initialValue: "pending",
    }),
  ],
  preview: {
    select: {
      title: "userEmail",
      subtitle: "trek.name",
      media: "trek.image"
    },
  },
});
