export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  area: string;
  description: string;
  imageUrl: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  social: {
    linkedin?: string;
    instagram?: string;
  };
}
