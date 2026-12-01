// The people shown on /team/. Matdo Lab is run by its founder today; add a
// member to this list to give them a card. photo is a path under public/.
export interface TeamMember {
  name: string;
  role: string;
  bio: string[];
  photo?: string;
  linkedin?: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Stanley Chan",
    role: "Founder, business and technology lead",
    bio: [
      "Stanley Chan founded Matdo Lab and runs both sides of the company: the business, and the technology behind Matdo Grade and Matdo Check, from product design and engineering to operations and customer support.",
      "He brings 20 years of experience in the camera industry and is an expert in machine learning and pattern recognition, the same foundations that let Matdo Grade read a photographed page of homework and check it.",
    ],
    photo: "/team/stanley-chan.webp",
  },
];
