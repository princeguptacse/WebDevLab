
const projects = [
  { id: 1, title: "To-Do App",   tech: ["HTML", "CSS", "JavaScript"], hours: 10, completed: true },
  { id: 2, title: "Weather App", tech: ["JavaScript", "API"],         hours: 15, completed: true },
  { id: 3, title: "Quiz App",    tech: ["HTML", "JavaScript"],        hours: 8,  completed: false },
  { id: 4, title: "Portfolio",   tech: ["HTML", "CSS"],               hours: 12, completed: true }
];

const before = JSON.stringify(projects);


const titles = projects.map(p => p.title);
console.log("Titles:", titles);

const completed = projects.filter(p => p.completed);
console.log("Completed:", completed.map(p => p.title));

const totalHours = projects.reduce((sum, p) => sum + p.hours, 0);
console.log("Total hours:", totalHours);

for (const { title, tech } of projects) {
  console.log(`${title} uses ${tech.join(", ")}`);
}

const updated = [...projects, { id: 5, title: "Calculator", tech: ["JavaScript"], hours: 5, completed: true }];
console.log("Original count:", projects.length, "| New count:", updated.length);

const allDone = projects.map(p => ({ ...p, completed: true }));
console.log("All done copy:", allDone.every(p => p.completed));


const technologies = [...new Set(projects.flatMap(p => p.tech))];
console.log("Technologies:", technologies);

const byHours = [...projects].sort((a, b) => b.hours - a.hours);
console.log("Longest first:", byHours.map(p => p.title));

console.log("Original unchanged:", JSON.stringify(projects) === before);
