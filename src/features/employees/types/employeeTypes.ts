export interface Employee {
  id: number;
  name: string;
  role: string;
  skills: string[];
  experience: number;
  location: string;
  employmentType: string;
  status: string;
  leaves: {
    availed: number;
    available: number;
  };
}
