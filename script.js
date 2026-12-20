// Global Chart.js grunge/monospace styling
Chart.defaults.color = "#9a958b";
Chart.defaults.borderColor = "rgba(230, 225, 214, 0.12)";
Chart.defaults.font.family = "'Space Mono', monospace";
Chart.defaults.font.size = 11;

// Chart 1: Doughnut — What Fans Paid (comScore estimates)
const doughnutCtx = document.getElementById("paidDoughnutChart").getContext("2d");
new Chart(doughnutCtx, {
  type: "doughnut",
  data: {
    labels: [
      "$0 (FREE)",
      "$0.01 – $4.00",
      "$4.01 – $8.00",
      "$8.01 – $12.00",
      "$12.00+"
    ],
    datasets: [
      {
        data: [62, 17, 11, 6, 4],
        backgroundColor: [
          "#2e2c2a",
          "#d9381e",
          "#e06d2e",
          "#e0a82e",
          "#2b9eb3"
        ],
        borderColor: "#121215",
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  },
  options: {
    responsive: true,
    cutout: "58%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 16,
          boxWidth: 12,
          color: "#e6e1d6"
        }
      },
      tooltip: {
        backgroundColor: "#0a0a0c",
        borderColor: "#d9381e",
        borderWidth: 1,
        cornerRadius: 0,
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.raw}%`
        }
      }
    }
  }
});

// Chart 2: Bar Chart — Release Milestones (Millions of Copies)
const revenueCtx = document.getElementById("revenueChart").getContext("2d");
new Chart(revenueCtx, {
  type: "bar",
  data: {
    labels: [
      "DIGITAL\n(OCT 2007)",
      "DISCBOX\n(DEC 2007)",
      "RETAIL CD/LP\n(YEAR 1)",
      "TOTAL REACH\n(EST.)"
    ],
    datasets: [
      {
        label: "MILLIONS OF COPIES",
        data: [1.2, 0.1, 1.75, 3.05],
        backgroundColor: ["#d9381e", "#e0a82e", "#2b9eb3", "#6b3fa0"],
        borderColor: "#e6e1d6",
        borderWidth: 1,
        borderRadius: 0,
        barPercentage: 0.65
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0a0a0c",
        borderColor: "#e0a82e",
        borderWidth: 1,
        cornerRadius: 0,
        callbacks: {
          label: (ctx) => ` ~${ctx.raw}M COPIES`
        }
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: {
        beginAtZero: true,
        max: 3.5,
        grid: { borderDash: [4, 4] },
        title: {
          display: true,
          text: "COPIES (MILLIONS)",
          color: "#e6e1d6"
        }
      }
    }
  }
});

// Chart 3: Horizontal Bar — Traditional Label vs. In Rainbows Rollout (Weeks)
const rolloutCtx = document.getElementById("rolloutChart").getContext("2d");
new Chart(rolloutCtx, {
  type: "bar",
  data: {
    labels: [
      "TYPICAL 2007\nMAJOR LABEL",
      "IN RAINBOWS\nDIRECT DROP"
    ],
    datasets: [
      {
        label: "WEEKS BEFORE RELEASE",
        data: [16, 1.4],
        backgroundColor: ["#2e2c2a", "#d9381e"],
        borderColor: "#e6e1d6",
        borderWidth: 1,
        borderRadius: 0,
        barPercentage: 0.55
      }
    ]
  },
  options: {
    indexAxis: "y",
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0a0a0c",
        borderColor: "#2b9eb3",
        borderWidth: 1,
        cornerRadius: 0,
        callbacks: {
          label: (ctx) =>
            ctx.dataIndex === 1
              ? " ~10 days (1.4 weeks)"
              : " ~16 weeks (avg. industry cycle)"
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 20,
        grid: { borderDash: [4, 4] },
        title: {
          display: true,
          text: "WEEKS (ANNOUNCEMENT → RELEASE)",
          color: "#e6e1d6"
        }
      },
      y: { grid: { display: false } }
    }
  }
});

// Background Audio Player ("Jigsaw Falling Into Place" — Instrumental)
const audio = document.getElementById("bgAudio");
const toggleBtn = document.getElementById("audioToggle");
const audioLabel = document.getElementById("audioLabel");
const tapeDot = document.getElementById("tapeDot");

audio.volume = 0.35;

toggleBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio
      .play()
      .then(() => {
        audioLabel.textContent = "MUTE TAPE";
        tapeDot.classList.add("playing");
      })
      .catch(() => {
        audioLabel.textContent = "NO MP3 FOUND";
      });
  } else {
    audio.pause();
    audioLabel.textContent = "PLAY TAPE";
    tapeDot.classList.remove("playing");
  }
});