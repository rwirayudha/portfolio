import "./style.css";

const skills = [
  { name: "Process Simulation", tools: "Aspen HYSYS, VMGSim, PVTsim" },
  { name: "Process Safety", tools: "HAZOP, LOPA, ISO audit" },
  { name: "Pipeline Hydraulics", tools: "HTRI, P&ID, pump sizing" },
  { name: "Reservoir Engineering", tools: "ECLIPSE, CMG, MRST" },
  { name: "Drilling Analytics", tools: "WITSML, real-time surveillance" },
  { name: "Data & Programming", tools: "Python, SQL, Spotfire, ML" },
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
