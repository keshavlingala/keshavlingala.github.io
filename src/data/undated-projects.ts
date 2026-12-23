/* Projects without a write-up or a date. Listed after the dated ones in the
   project log and the markdown twins, and linked straight to the live site. */
export interface UndatedProject {
  title: string;
  description: string;
  url: string;
  image: string;
}

export const UNDATED_PROJECTS: UndatedProject[] = [
  {
    title: "Swasthomeo: Clinic Website",
    description:
      "Personal project: designed and built the website for a friend's homeopathy clinic in Hyderabad, India.",
    url: "https://swasthomeo.com",
    image: "/logos/swasthomeo.jpg",
  },
];
