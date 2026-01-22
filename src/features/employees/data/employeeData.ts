const skillsPool = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "PostgreSQL",
  "AWS",
  "HTML",
  "CSS",
  "Redux",
  "Jest",
  "Cypress",
];

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "QA Engineer",
  "UI/UX Designer",
  "DevOps Engineer",
];

const locations = [
  "Bengaluru",
  "Delhi",
  "Mumbai",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Noida",
];

const statuses = ["Active", "On Leave", "Inactive"];
const employmentTypes = ["Full-time", "Contract"];

function getRandomItems(arr: string[], count: number) {
  return arr.sort(() => 0.5 - Math.random()).slice(0, count);
}

export const employeesList = Array.from({ length: 1000 }, (_, i) => {
  const available = 24;
  const availed = Math.floor(Math.random() * (available + 1));

  return {
    id: i + 1,
    name: `Employee ${i + 1}`,
    role: roles[Math.floor(Math.random() * roles.length)],
    skills: getRandomItems(skillsPool, 3),
    experience: Math.floor(Math.random() * 10) + 1,
    location: locations[Math.floor(Math.random() * locations.length)],
    employmentType:
      employmentTypes[Math.floor(Math.random() * employmentTypes.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    leaves: {
      availed,
      available: available - availed,
    },
  };
});
