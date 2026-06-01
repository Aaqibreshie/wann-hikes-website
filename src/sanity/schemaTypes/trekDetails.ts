import { defineField, defineType } from "sanity";

export const trekDetailsType = defineType({
  name: "trekDetails",
  title: "Full Trek Details",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Trek Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "altitude",
      title: "Maximum Altitude",
      type: "string",
      description: "e.g., '13,750 ft'",
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: "e.g., '7 Days'",
    }),
    defineField({
      name: "distance",
      title: "Total Distance",
      type: "string",
      description: "e.g., '72 km'",
    }),
    defineField({
      name: "difficulty",
      title: "Difficulty",
      type: "string",
      description: "e.g., 'Moderate to Difficult'",
    }),
    defineField({
      name: "startLocation",
      title: "Start Location",
      type: "string",
      description: "e.g., 'Srinagar'",
    }),
    defineField({
      name: "bestTime",
      title: "Best Time to Visit",
      type: "string",
      description: "e.g., 'July to September'",
    }),
    defineField({
      name: "itinerary",
      title: "Day-by-Day Itinerary",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "day", title: "Day Number", type: "number" },
            { name: "title", title: "Day Title", type: "string", description: "e.g., 'Srinagar to Sonamarg'" },
            { name: "distance", title: "Distance/Time", type: "string", description: "e.g., '4 hours drive'" },
            { name: "description", title: "Description", type: "text" },
          ],
        },
      ],
    }),
    defineField({
      name: "gpxFile",
      title: "GPX Route File",
      type: "file",
      description: "Upload a .gpx file to render the interactive topographic map route.",
      options: {
        accept: ".gpx",
      },
    }),
  ],
});
