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

//need to remove this later
//@ts-ignore
export enum sortColumns {
  NAME = "name",
  LOCATION = "location",
  ROLE = "role",
  STATUS = "status",
}
