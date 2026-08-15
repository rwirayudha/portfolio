import "./style.css";

const skills = [
  { name: "Marine Cargo Operations", tools: "Stevedoring, stowage, cargo planning" },
  { name: "Process Optimization", tools: "Lean, six sigma, bottleneck analysis" },
  { name: "Project Management", tools: "Stakeholder coordination, scheduling" },
  { name: "Data & Business Analytics", tools: "Python, SQL, Excel, dashboarding" },
  { name: "Industrial Engineering", tools: "Layout, throughput, SOP design" },
  { name: "HSE & Compliance", tools: "Port & marine safety, permits" },
];

const grid = document.getElementById("skills-grid");
grid.innerHTML = skills
  .map(
    (s) => `
    <div class="p-5 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-teal-500 transition-colors">
      <h4 class="font-semibold text-white">${s.name}</h4>
      <p class="mt-2 text-sm text-zinc-400">${s.tools}</p>
    </div>`,
  )
  .join("");
