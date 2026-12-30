
// Select HTML elements
const textInput = document.getElementById("textInput");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const wordCloud = document.getElementById("wordCloud");
const message = document.getElementById("message");

// Generate word cloud
generateBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  // Validate input
  if (!text) {
    wordCloud.innerHTML = '<p class="placeholder">Your word cloud will appear here.</p>';
    message.textContent = "Please enter some text first.";
    return;
  }

  message.textContent = "";

  // Extract words and ignore punctuation
  const words = text.toLowerCase().match(
    /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu
  ) || [];

  if (words.length === 0) {
    wordCloud.innerHTML = '<p class="placeholder">No words found.</p>';
    return;
  }

  // Count word frequency
  const wordCounts = new Map();

  words.forEach((word) => {
    wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
  });

  // Sort words by frequency
  const sortedWords = Array.from(wordCounts.entries()).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );

  // Find highest frequency
  const maxFrequency = sortedWords[0][1];

  // Clear previous cloud
  wordCloud.replaceChildren();

  // Color palette
  const colors = [
    "#8b5cf6",
    "#ec4899",
    "#3b82f6",
    "#16a34a",
    "#f59e0b",
    "#ef4444",
    "#0891b2"
  ];

  // Create cloud words
  sortedWords.forEach(([word, frequency], index) => {
    const wordElement = document.createElement("span");

    wordElement.className = "word";
    wordElement.textContent = word;

    // Bigger words appear more frequently
    const fontSize = 14 + (frequency / maxFrequency) * 30;
    wordElement.style.fontSize = `${fontSize}px`;

    // Assign colors
    wordElement.style.color = colors[index % colors.length];

    // Add frequency information
    wordElement.title = `Appeared ${frequency} time(s)`;

    wordCloud.appendChild(wordElement);
  });
});

// Clear everything
clearBtn.addEventListener("click", () => {
  textInput.value = "";

  wordCloud.innerHTML =
    '<p class="placeholder">Your word cloud will appear here.</p>';

  message.textContent = "";
});
