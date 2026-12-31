/**
 * Case studies. While `draft` is true the page opens only in local development:
 * a production build answers "not found", and it is left out of the sitemap.
 * Figures come from one of our own AdAMS survey reports.
 */
export const corridorSurvey = {
  draft: true,
  href: "/case-studies/corridor-pavement-survey",
  title: "A corridor's pavement distress, from five minutes of video",
  summary: "One drive along an urban corridor became a mapped list of pavement distress, graded by severity and ready for field checks.",
  facts: [
    { value: "5 min", label: "of survey video" },
    { value: "9,000", label: "video frames recorded" },
    { value: "62", label: "distress records mapped" },
    { value: "19", label: "in the high-severity band" },
  ],
  distress: { total: 62, types: 5, leading: { name: "Longitudinal cracks", count: 37 }, high: 19 },
};
