const defaultTopics = [
  { topic: "Algebra", correct: 12, incorrect: 8 },
  { topic: "Geometry", correct: 7, incorrect: 13 },
  { topic: "Trigonometry", correct: 5, incorrect: 15 },
  { topic: "Calculus", correct: 16, incorrect: 4 },
  { topic: "Statistics", correct: 18, incorrect: 2 },
];

function createRow(topic) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="text" value="${topic.topic || ""}" /></td>
    <td><input type="number" min="0" value="${topic.correct ?? 0}" /></td>
    <td><input type="number" min="0" value="${topic.incorrect ?? 0}" /></td>
    <td><button class="btn secondary btn-small remove-row">×</button></td>
  `;
  return tr;
}

function loadTableFromTopics(topics) {
  const tbody = document.getElementById("topicsTableBody");
  tbody.innerHTML = "";
  topics.forEach((t) => {
    tbody.appendChild(createRow(t));
  });
}

function readTopicsFromTable() {
  const rows = Array.from(document.querySelectorAll("#topicsTableBody tr"));
  const topics = [];
  rows.forEach((row) => {
    const inputs = row.querySelectorAll("input");
    const topic = inputs[0].value.trim();
    const correct = Number(inputs[1].value || 0);
    const incorrect = Number(inputs[2].value || 0);
    if (topic) {
      topics.push({ topic, correct, incorrect });
    }
  });
  return topics;
}

function classifyStrengthAndSeverity(accuracy) {
  if (accuracy >= 80) return { strength: "Strong", severity: "Low" };
  if (accuracy >= 60) return { strength: "Moderate", severity: "Moderate" };
  if (accuracy >= 40) return { strength: "Weak", severity: "High" };
  return { strength: "Weak", severity: "High" };
}

function computeMetrics(
  topics,
  marksPerCorrect = 4,
  marksPerIncorrect = -1
) {
  return topics.map((t) => {
    const correct = Math.max(Number(t.correct || 0), 0);
    const incorrect = Math.max(Number(t.incorrect || 0), 0);
    const total = correct + incorrect;
    const accuracy = total > 0 ? (correct / total) * 100 : 0;
    const rawScore = correct * marksPerCorrect + incorrect * marksPerIncorrect;
    const swingPerWrong = marksPerCorrect - marksPerIncorrect;
    const marksLost = incorrect * swingPerWrong;
    const { strength, severity } = classifyStrengthAndSeverity(accuracy);
    return {
      topic: t.topic,
      correct,
      incorrect,
      total,
      accuracyPercent: Number(accuracy.toFixed(1)),
      rawScore,
      marksLost,
      strengthLevel: strength,
      severity,
    };
  });
}

function rankWeakTopics(metrics) {
  const weak = metrics.filter((m) =>
    ["Weak", "Moderate"].includes(m.strengthLevel)
  );
  weak.sort((a, b) => a.accuracyPercent - b.accuracyPercent);
  return weak;
}

function topicProfile(name) {
  const n = (name || "").toLowerCase();
  if (n.includes("trig")) return "Trigonometry";
  if (n.includes("geo")) return "Geometry";
  if (n.includes("algebra")) return "Algebra";
  if (n.includes("calculus")) return "Calculus";
  if (n.includes("stat")) return "Statistics";
  return "General";
}

function conceptExplanation(name) {
  const p = topicProfile(name);
  if (p === "Trigonometry") {
    return "Trigonometry studies the relationships between angles and sides of triangles, especially right-angled triangles. The basic trigonometric ratios—sine (sin), cosine (cos), and tangent (tan)—relate an angle to side lengths. With a few standard values and identities, you can solve height, distance, and angle questions step by step.";
  }
  if (p === "Geometry") {
    return "Geometry focuses on shapes and figures like triangles, circles, and polygons. Most problems use simple angle rules, congruence/similarity, and formulas for perimeter, area, and volume. Reading the diagram carefully and applying the right theorem is the key.";
  }
  if (p === "Algebra") {
    return "Algebra uses symbols and letters to represent numbers. You solve equations by keeping both sides balanced while simplifying expressions and isolating the unknown. Once the rules feel natural, many word problems become straightforward to translate and solve.";
  }
  if (p === "Calculus") {
    return "Calculus studies change and accumulation. Derivatives measure how fast something is changing (slope), and integrals measure total accumulation (area under a curve). Most exam questions rely on a small set of derivative rules and basic area ideas.";
  }
  if (p === "Statistics") {
    return "Statistics helps you describe and interpret data. You use measures like mean, median, mode, and simple probability to understand what data is saying. Many questions are about reading tables or graphs and applying these basic definitions.";
  }
  return `${name} is an important topic. Start from key definitions and formulas, then do a few very simple examples before moving to mixed or word problems. Short, regular practice sessions build speed and confidence.`;
}

function practiceQuestions(name) {
  const p = topicProfile(name);
  if (p === "Trigonometry") {
    return [
      "In a right-angled triangle, one acute angle is 30° and the hypotenuse is 10 units. Find the side opposite the 30° angle.",
      "If sin θ = 3/5 for an acute angle θ, find cos θ.",
      "A ladder leans against a wall at 60°. The foot is 2 m from the wall. Find the length of the ladder (take cos 60° = 1/2).",
    ];
  }
  if (p === "Geometry") {
    return [
      "A triangle has sides 3 cm, 4 cm, and 5 cm. Check if it is right-angled.",
      "Find the area of a rectangle with length 8 cm and width 5 cm.",
      "The interior angles of a triangle are in the ratio 2 : 3 : 4. Find each angle.",
    ];
  }
  if (p === "Algebra") {
    return [
      "Solve for x: 3x + 5 = 20.",
      "Factorise completely: x^2 - 5x + 6.",
      "If 2x - 3 = 9, find x and then compute x + 4.",
    ];
  }
  if (p === "Calculus") {
    return [
      "Find the derivative of f(x) = x^2.",
      "If f(x) = 3x^3, find f'(x).",
      "Evaluate the definite integral ∫ from 0 to 1 of x dx.",
    ];
  }
  if (p === "Statistics") {
    return [
      "Find the mean of the data: 2, 4, 6, 8, 10.",
      "For the data 3, 3, 4, 5, 7, find the median.",
      "A die is rolled once. What is the probability of getting an even number?",
    ];
  }
  return [
    `Write 3 key definitions related to "${name}" with one simple example each.`,
    `Solve one very easy textbook question from "${name}" and explain each step in your own words.`,
    `Create one basic multiple-choice question from "${name}" and give the correct answer with a short explanation.`,
  ];
}

function topicResources(name) {
  const p = topicProfile(name);
  if (p === "Trigonometry") {
    return [
      {
        title: "Basic Trigonometry Ratios & Right Triangle Intro",
        url: "https://www.youtube.com/watch?v=vR9eybvKQag",
      },
      {
        title: "Trigonometry Problems for Beginners",
        url: "https://www.youtube.com/watch?v=muQDn6Pw1TU",
      },
    ];
  }
  if (p === "Geometry") {
    return [
      {
        title: "Basic Geometry – Angles, Triangles, and Polygons",
        url: "https://www.youtube.com/watch?v=1E_fNYm4FGg",
      },
      {
        title: "Geometry Problem-Solving for Exams",
        url: "https://www.youtube.com/watch?v=dJ7HcQ9r9sk",
      },
    ];
  }
  if (p === "Algebra") {
    return [
      {
        title: "Solving Linear Equations Step-by-Step",
        url: "https://www.youtube.com/watch?v=3Q1h4A1h7C8",
      },
      {
        title: "Basic Factorization & Quadratics",
        url: "https://www.youtube.com/watch?v=FOA9ij8v3gw",
      },
    ];
  }
  if (p === "Calculus") {
    return [
      {
        title: "Introduction to Derivatives",
        url: "https://www.youtube.com/watch?v=ANyVpms0UBY",
      },
      {
        title: "Basic Integration – Area Under the Curve",
        url: "https://www.youtube.com/watch?v=O0By4Zq0OFc",
      },
    ];
  }
  if (p === "Statistics") {
    return [
      {
        title: "Mean, Median, Mode – Basic Statistics",
        url: "https://www.youtube.com/watch?v=Vfo5le26IhY",
      },
      {
        title: "Basic Probability for Beginners",
        url: "https://www.youtube.com/watch?v=uzkc-qNVoOk",
      },
    ];
  }
  return [
    {
      title: `Concept Overview for ${name}`,
      url:
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(name + " basics"),
    },
  ];
}

function generateRevisionPlan(weakTopics, strongTopics, dailyHours) {
  const hours = dailyHours > 0 ? dailyHours : 2;
  const ordered = [...weakTopics, ...strongTopics];
  if (!ordered.length) return [];
  const plan = [];
  for (let day = 1; day <= 7; day++) {
    const focus = [ordered[(day - 1) % ordered.length]];
    const concept = Math.max(0.5, hours * 0.3);
    const practice = Math.max(0.75, hours * 0.5);
    const quick = Math.max(0.25, hours - concept - practice);
    plan.push({
      day,
      focusTopics: focus,
      conceptReviewHours: Number(concept.toFixed(2)),
      practiceHours: Number(practice.toFixed(2)),
      quickRevisionHours: Number(quick.toFixed(2)),
      notes:
        "Prioritise clarity over speed. Mark all doubts to revisit the next day.",
    });
  }
  return plan;
}

function renderPerformanceSummary(metrics, totalMarksLost, studentName, examType, dailyHours) {
  const el = document.getElementById("performanceSummary");
  if (!metrics.length) {
    el.innerHTML = "<p>No topics to analyze yet.</p>";
    return;
  }
  const strong = metrics.filter((m) => m.strengthLevel === "Strong").length;
  const moderate = metrics.filter((m) => m.strengthLevel === "Moderate").length;
  const weak = metrics.filter((m) => m.strengthLevel === "Weak").length;

  el.innerHTML = `
    <div class="grid-two">
      <div>
        <div class="section-subtitle">Student & Exam</div>
        <div class="pill-row">
          <span class="pill"><strong>Student:</strong> ${studentName}</span>
          <span class="pill"><strong>Exam:</strong> ${examType}</span>
          <span class="pill"><strong>Study hrs/day:</strong> ${dailyHours}</span>
        </div>
      </div>
      <div>
        <div class="section-subtitle">Topic Strength Summary</div>
        <div class="pill-row">
          <span class="pill strong">Strong: ${strong}</span>
          <span class="pill moderate">Moderate: ${moderate}</span>
          <span class="pill weak">Weak: ${weak}</span>
          <span class="pill"><strong>Total topics:</strong> ${metrics.length}</span>
          <span class="pill"><strong>Marks lost (swing):</strong> ${totalMarksLost.toFixed(
            1
          )}</span>
        </div>
      </div>
    </div>
  `;
}

function renderTopicAccuracy(metrics) {
  const el = document.getElementById("topicAccuracy");
  if (!metrics.length) {
    el.innerHTML = "<p>No data yet.</p>";
    return;
  }
  const rows = metrics
    .map(
      (m) => `
      <tr>
        <td>${m.topic}</td>
        <td>${m.correct}</td>
        <td>${m.incorrect}</td>
        <td>${m.total}</td>
        <td>${m.accuracyPercent}%</td>
        <td>${m.strengthLevel}</td>
      </tr>
    `
    )
    .join("");
  el.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Topic</th>
          <th>Correct</th>
          <th>Incorrect</th>
          <th>Total</th>
          <th>Accuracy %</th>
          <th>Strength</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderMarksLost(metrics) {
  const el = document.getElementById("marksLost");
  if (!metrics.length) {
    el.innerHTML = "<p>No data yet.</p>";
    return;
  }
  const rows = metrics
    .map(
      (m) => `
      <tr>
        <td>${m.topic}</td>
        <td>${m.incorrect}</td>
        <td>${m.marksLost}</td>
        <td>${m.rawScore}</td>
      </tr>
    `
    )
    .join("");
  el.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Topic</th>
          <th>Incorrect</th>
          <th>Marks Lost (swing)</th>
          <th>Raw Score</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderWeakTopics(weakMetrics) {
  const el = document.getElementById("weakTopics");
  if (!weakMetrics.length) {
    el.innerHTML = "<p>All topics are currently strong with the chosen thresholds.</p>";
    return;
  }
  const rows = weakMetrics
    .map(
      (m, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${m.topic}</td>
        <td>${m.accuracyPercent}%</td>
        <td>${m.severity}</td>
      </tr>
    `
    )
    .join("");
  el.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Topic</th>
          <th>Accuracy %</th>
          <th>Severity</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderConceptsSection(weakMetrics, metrics) {
  const el = document.getElementById("conceptsSection");
  const focus = weakMetrics.length ? weakMetrics : metrics;
  if (!focus.length) {
    el.innerHTML = "<p>No topics to display.</p>";
    return;
  }
  el.innerHTML = focus
    .map((m) => {
      const qs = practiceQuestions(m.topic);
      const res = topicResources(m.topic);
      const sevClass =
        m.severity === "High"
          ? "severity-high"
          : m.severity === "Moderate"
          ? "severity-moderate"
          : "severity-low";
      return `
        <article class="topic-card">
          <h3>${m.topic}</h3>
          <div class="topic-meta">
            <span class="badge ${sevClass}">Severity: ${m.severity}</span>
            <span class="badge">Accuracy: ${m.accuracyPercent}%</span>
            <span class="badge">Strength: ${m.strengthLevel}</span>
          </div>
          <p class="topic-section-title">Concept Explanation</p>
          <p>${conceptExplanation(m.topic)}</p>

          <p class="topic-section-title">Practice Questions (2–3)</p>
          <ul class="topic-section-list">
            ${qs
              .slice(0, 3)
              .map((q) => `<li>${q}</li>`)
              .join("")}
          </ul>

          <p class="topic-section-title">Recommended Resources</p>
          <ul class="topic-section-list">
            ${res
              .map(
                (r) =>
                  `<li><a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.title}</a></li>`
              )
              .join("")}
          </ul>
        </article>
      `;
    })
    .join("");
}

function renderRevisionPlan(plan) {
  const el = document.getElementById("revisionPlan");
  if (!plan.length) {
    el.innerHTML = "<p>Add at least one topic to build a revision plan.</p>";
    return;
  }
  el.innerHTML = plan
    .map(
      (d) => `
      <article class="topic-card">
        <h3>Day ${d.day} – Focus: ${d.focusTopics.join(", ")}</h3>
        <ul class="topic-section-list">
          <li><strong>Concept review:</strong> ${d.conceptReviewHours} hours</li>
          <li><strong>Targeted practice:</strong> ${d.practiceHours} hours</li>
          <li><strong>Quick revision:</strong> ${d.quickRevisionHours} hours</li>
          <li><strong>Notes:</strong> ${d.notes}</li>
        </ul>
      </article>
    `
    )
    .join("");
}

function init() {
  const jsonInput = document.getElementById("jsonInput");
  jsonInput.value = JSON.stringify(defaultTopics, null, 2);

  loadTableFromTopics(defaultTopics);

  document
    .getElementById("addRowBtn")
    .addEventListener("click", () => {
      const tbody = document.getElementById("topicsTableBody");
      tbody.appendChild(createRow({ topic: "", correct: 0, incorrect: 0 }));
    });

  document
    .getElementById("topicsTableBody")
    .addEventListener("click", (e) => {
      if (e.target.classList.contains("remove-row")) {
        e.target.closest("tr").remove();
      }
    });

  document.getElementById("loadJsonBtn").addEventListener("click", () => {
    const errorEl = document.getElementById("errorMsg");
    errorEl.textContent = "";
    try {
      const parsed = JSON.parse(jsonInput.value);
      if (!Array.isArray(parsed)) {
        throw new Error("JSON must be a list of topic objects.");
      }
      loadTableFromTopics(parsed);
    } catch (err) {
      errorEl.textContent = "Invalid JSON: " + err.message;
    }
  });

  document.getElementById("analyzeBtn").addEventListener("click", () => {
    const errorEl = document.getElementById("errorMsg");
    errorEl.textContent = "";
    const topics = readTopicsFromTable();
    if (!topics.length) {
      errorEl.textContent = "Please enter at least one topic.";
      return;
    }
    const studentName = document.getElementById("studentName").value || "Student";
    const examType =
      document.getElementById("examType").value || "Entrance Mock Test";
    const dailyHours = Number(
      document.getElementById("dailyHours").value || 3
    );

    const metrics = computeMetrics(topics);
    const weakMetrics = rankWeakTopics(metrics);
    const totalMarksLost = metrics.reduce(
      (sum, m) => sum + m.marksLost,
      0
    );

    const weakTopicsList = weakMetrics.map((w) => w.topic);
    const strongTopicsList = metrics
      .filter((m) => m.strengthLevel === "Strong")
      .map((m) => m.topic);
    const weakForPlan =
      weakTopicsList.length ? weakTopicsList : metrics.map((m) => m.topic);
    const plan = generateRevisionPlan(
      weakForPlan,
      strongTopicsList,
      dailyHours
    );

    renderPerformanceSummary(
      metrics,
      totalMarksLost,
      studentName,
      examType,
      dailyHours
    );
    renderTopicAccuracy(metrics);
    renderMarksLost(metrics);
    renderWeakTopics(weakMetrics);
    renderConceptsSection(weakMetrics, metrics);
    renderRevisionPlan(plan);
  });
}

document.addEventListener("DOMContentLoaded", init);