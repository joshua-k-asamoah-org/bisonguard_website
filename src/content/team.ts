/** The team, shown on the About page. Members without a photo get their initials; without a role, just the name. */
export type Member = {
  id: string;
  name: string;
  role?: string;
  image?: string;
};

export const team: Member[] = [
  { id: "armstrong-aboah", name: "Armstrong Aboah, PhD", role: "Founder & President", image: "/media/team/armstrong.webp" },
  { id: "andrews-danyo", name: "Andrews Danyo", role: "Co-Founder & CEO", image: "/media/team/andrews.webp" },
  { id: "yaw-osafo-amanoah", name: "Yaw Osafo Amanoah", role: "Chief Operating Officer" },
  { id: "blessing-agyei-kyem", name: "Blessing Agyei Kyem", role: "Chief Technology Officer", image: "/media/team/blessing.webp" },
];
