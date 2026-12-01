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
    name: "",
    role: "Founder, business and technology lead",
    bio: [
    ],
    photo: "",
  },
];
