
// Select HTML elements
const textInput = document.getElementById("textInput");
const countBtn = document.getElementById("countBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");
const message = document.getElementById("message");

// Count word frequency
countBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  // Validate input
  if (!text) {
    output.innerHTML = '<p class="placeholder">Your results will appear here.</p>';
    message.textContent = "Please enter some text first.";
    return;
  }

  message.textContent = "";

  // Extract words and ignore punctuation
  const words = text.toLowerCase().match(
    /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu
  ) || [];

  if (words.length === 0) {
    output.innerHTML = '<p class="placeholder">No words found.</p>';
    return;
  }

  // Store word frequencies
  const wordCounts = new Map();

  words.forEach((word) => {
    wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
  });

  // Sort words by frequency (highest first)
  const sortedWords = Array.from(wordCounts.entries()).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );

  // Clear previous results
  output.replaceChildren();

  // Display results
  sortedWords.forEach(([word, frequency]) => {
    const row = document.createElement("div");
    row.className = "result-row";

    const wordElement = document.createElement("span");
    wordElement.textContent = word;

    const frequencyElement = document.createElement("span");
    frequencyElement.textContent = frequency;

    row.append(wordElement, frequencyElement);
    output.appendChild(row);
  });
});

// Clear everything
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  output.innerHTML = '<p class="placeholder">Your results will appear here.</p>';
  message.textContent = "";
});
