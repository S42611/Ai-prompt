// ---------- Grab the elements we need ----------
const roleInput        = document.getElementById("role");
const taskInput        = document.getElementById("task");
const contextInput     = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput      = document.getElementById("format");

const generateBtn = document.getElementById("generateBtn");
const clearBtn    = document.getElementById("clearBtn");
const copyBtn     = document.getElementById("copyBtn");
const sampleBtn   = document.getElementById("sampleBtn");

const output  = document.getElementById("output");
const errorEl = document.getElementById("error");

const placeholderText = "Your generated prompt will appear here.";

// ---------- Generate the prompt ----------
function generatePrompt() {
  const role        = roleInput.value.trim();
  const task        = taskInput.value.trim();
  const context     = contextInput.value.trim();
  const constraints = constraintsInput.value.trim();
  const format      = formatInput.value.trim();

  // Role and task are required
  if (role === "" || task === "") {
    errorEl.textContent = "Please fill in at least the Role and Task fields.";
    return;
  }
  errorEl.textContent = "";

  // Build the prompt line by line
  let prompt = "Act as " + role + ".\n\n";
  prompt += "Task: " + task + "\n";

  if (context !== "")     prompt += "\nContext: " + context + "\n";
  if (constraints !== "") prompt += "\nConstraints: " + constraints + "\n";
  if (format !== "")      prompt += "\nOutput format: " + format + "\n";

  prompt += "\nIf anything is unclear, ask me a question before you answer.";

  output.textContent = prompt;
  output.classList.remove("empty");
}

// ---------- Copy to clipboard ----------
function copyPrompt() {
  if (output.classList.contains("empty")) {
    errorEl.textContent = "Generate a prompt first, then copy it.";
    return;
  }

  navigator.clipboard.writeText(output.textContent)
    .then(function () {
      copyBtn.textContent = "Copied!";
      setTimeout(function () { copyBtn.textContent = "Copy prompt"; }, 1500);
    })
    .catch(function () {
      errorEl.textContent = "Copy failed. Select the text and copy it manually.";
    });
}

// ---------- Clear everything ----------
function clearAll() {
  roleInput.value = "";
  taskInput.value = "";
  contextInput.value = "";
  constraintsInput.value = "";
  formatInput.value = "";
  errorEl.textContent = "";
  output.textContent = placeholderText;
  output.classList.add("empty");
  roleInput.focus();
}

// ---------- Load a sample ----------
function loadSample() {
  roleInput.value        = "a friendly data structures tutor";
  taskInput.value        = "Explain the difference between a stack and a queue";
  contextInput.value     = "I am a second-year engineering student preparing for my exam next week and I know basic Python";
  constraintsInput.value = "Use simple language, keep it under 250 words, and avoid heavy jargon";
  formatInput.value      = "A short explanation, a comparison table, and one Python example for each";
  generatePrompt();
}

// ---------- Connect buttons to functions ----------
generateBtn.addEventListener("click", generatePrompt);
copyBtn.addEventListener("click", copyPrompt);
clearBtn.addEventListener("click", clearAll);
sampleBtn.addEventListener("click", loadSample);
