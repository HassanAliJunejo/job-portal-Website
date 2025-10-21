const jobs = [
  { title: "Frontend Developer", skills: "HTML, CSS, JS, React" },
  { title: "Backend Developer", skills: "Node.js, Express, MongoDB" },
  { title: "Full Stack Engineer", skills: "React, Node, Database" },
  { title: "UI/UX Designer", skills: "Figma, Adobe XD, Design Systems" },
  { title: "AI Developer", skills: "Python, OpenAI API, TensorFlow" }
];

const jobList = document.getElementById("jobList");
const searchJob = document.getElementById("searchJob");
const analyzeBtn = document.getElementById("analyzeBtn");
const resumeUpload = document.getElementById("resumeUpload");
const resultBox = document.getElementById("resultBox");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");

// Render job listings
function renderJobs(filterText = "") {
  jobList.innerHTML = "";
  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(filterText.toLowerCase())
  );

  filtered.forEach(job => {
    const div = document.createElement("div");
    div.classList.add("job-card");
    div.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Required Skills:</strong> ${job.skills}</p>
      <button>Apply</button>
    `;
    jobList.appendChild(div);
  });
}

// Simulate resume analysis
function analyzeResume() {
  const file = resumeUpload.files[0];
  if (!file) {
    alert("Please upload a resume first!");
    return;
  }

  const randomScore = Math.floor(Math.random() * 41) + 60; // 60–100%
  resultBox.classList.remove("hidden");
  progressBar.style.width = "0%";
  scoreText.textContent = "Analyzing...";

  let progress = 0;
  const interval = setInterval(() => {
    if (progress < randomScore) {
      progress++;
      progressBar.style.width = progress + "%";
    } else {
      clearInterval(interval);
      scoreText.textContent = `Your Resume Match Score: ${randomScore}%`;
    }
  }, 30);
}

// Event listeners
searchJob.addEventListener("input", e => renderJobs(e.target.value));
analyzeBtn.addEventListener("click", analyzeResume);

// Initial load
renderJobs();
