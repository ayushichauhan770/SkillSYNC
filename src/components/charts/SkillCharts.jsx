import { useEffect, useState } from "react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { categoryComparison } from "../../utils/analysis";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Filler, Legend);

ChartJS.defaults.font.family = "Plus Jakarta Sans, Segoe UI, sans-serif";
ChartJS.defaults.color = "#5d4f5d";

const tooltip = {
  backgroundColor: "#241324",
  titleColor: "#E5AD38",
  bodyColor: "#E8EAED",
  padding: 10,
  cornerRadius: 4,
};

function axisScale(stacked = false) {
  return {
    stacked,
    grid: { color: "rgba(53, 28, 53, 0.07)" },
    ticks: { color: "#5d4f5d" },
    border: { display: false },
  };
}

function useFontReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);
  return ready;
}

export function MatchDoughnut({ gap }) {
  const ready = useFontReady();
  const data = {
    labels: ["Matched weight", "Gap weight"],
    datasets: [
      {
        data: [gap.matchedWeight, gap.totalWeight - gap.matchedWeight],
        backgroundColor: ["#351C35", "#CFD4DC"],
        borderColor: "#FFFFFF",
        borderWidth: 2,
        hoverOffset: 3,
      },
    ],
  };
  return (
    <div className="chart-frame" role="img" aria-label={`Skill match ${gap.percentage} percent`}>
      <Doughnut
        key={ready ? "ready" : "wait"}
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout: "70%",
          plugins: { legend: { position: "bottom" }, tooltip },
        }}
      />
    </div>
  );
}

export function MatchCountBar({ gap }) {
  const ready = useFontReady();
  const data = {
    labels: ["Matched skills", "Skills to improve"],
    datasets: [
      {
        label: "Skills",
        data: [gap.matched.length, gap.missing.length],
        backgroundColor: ["#351C35", "#BFC5CE"],
        borderRadius: 3,
        maxBarThickness: 40,
      },
    ],
  };
  return (
    <div className="chart-frame" role="img" aria-label="Matched skills compared with missing skills">
      <Bar
        key={ready ? "ready" : "wait"}
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip },
          scales: {
            x: { ...axisScale(), grid: { display: false } },
            y: { ...axisScale(), beginAtZero: true, ticks: { precision: 0, color: "#5d4f5d" } },
          },
        }}
      />
    </div>
  );
}

export function LevelComparisonChart({ gap }) {
  const ready = useFontReady();
  const data = {
    labels: gap.skills.map((skill) => skill.name),
    datasets: [
      {
        label: "Sample profile",
        data: gap.skills.map((skill) => skill.studentLevel),
        backgroundColor: "#856E85",
        borderRadius: 2,
        maxBarThickness: 14,
      },
      {
        label: "Role expectation",
        data: gap.skills.map((skill) => skill.expectation),
        backgroundColor: "#351C35",
        borderRadius: 2,
        maxBarThickness: 14,
      },
    ],
  };
  return (
    <div className="chart-frame chart-frame--tall" role="img" aria-label="Your sample skill levels compared with role expectations">
      <Bar
        key={ready ? "ready" : "wait"}
        data={data}
        options={{
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" }, tooltip },
          scales: {
            x: { ...axisScale(), beginAtZero: true, max: 100 },
            y: { ...axisScale(), grid: { display: false } },
          },
        }}
      />
    </div>
  );
}

export function CategoryChart({ gap }) {
  const ready = useFontReady();
  const rows = categoryComparison(gap);
  const data = {
    labels: rows.map((row) => row.category),
    datasets: [
      {
        label: "Matched weight",
        data: rows.map((row) => row.matched),
        backgroundColor: "#351C35",
        borderRadius: 2,
        maxBarThickness: 28,
      },
      {
        label: "Missing weight",
        data: rows.map((row) => row.missing),
        backgroundColor: "#C9CFD7",
        borderRadius: 2,
        maxBarThickness: 28,
      },
    ],
  };
  return (
    <div className="chart-frame" role="img" aria-label="Skill weight by category">
      <Bar
        key={ready ? "ready" : "wait"}
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" }, tooltip },
          scales: {
            x: { ...axisScale(true), grid: { display: false } },
            y: { ...axisScale(true), beginAtZero: true },
          },
        }}
      />
    </div>
  );
}

export function LearningChart({ rows }) {
  const ready = useFontReady();
  const score = { Completed: 100, "In Progress": 50, "Not Started": 8 };
  const data = {
    labels: rows.map((row) => row.name),
    datasets: [
      {
        label: "Learning status",
        data: rows.map((row) => score[row.status]),
        backgroundColor: rows.map((row) => {
          if (row.status === "Completed") return "#351C35";
          if (row.status === "In Progress") return "#7D637D";
          return "#D1D5DC";
        }),
        borderRadius: 2,
        maxBarThickness: 26,
      },
    ],
  };
  return (
    <div className="chart-frame chart-frame--tall" role="img" aria-label="Learning status for each roadmap skill">
      <Bar
        key={ready ? "ready" : "wait"}
        data={data}
        options={{
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip },
          scales: {
            x: {
              ...axisScale(),
              beginAtZero: true,
              max: 100,
              ticks: {
                color: "#5d4f5d",
                callback: (value) => `${value}%`,
              },
            },
            y: { ...axisScale(), grid: { display: false } },
          },
        }}
      />
    </div>
  );
}

export function StatusDoughnut({ progress }) {
  const ready = useFontReady();
  const data = {
    labels: ["Completed", "In progress", "Not started"],
    datasets: [
      {
        data: [progress.completed, progress.ongoing, progress.pending],
        backgroundColor: ["#351C35", "#7D637D", "#D1D5DC"],
        borderColor: "#FFFFFF",
        borderWidth: 2,
      },
    ],
  };
  return (
    <div className="chart-frame" role="img" aria-label={`Learning completion ${progress.percentage} percent`}>
      <Doughnut
        key={ready ? "ready" : "wait"}
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout: "68%",
          plugins: { legend: { position: "bottom" }, tooltip },
        }}
      />
    </div>
  );
}
