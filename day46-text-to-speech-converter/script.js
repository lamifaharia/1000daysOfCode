
// Select HTML elements
const textInput = document.getElementById("textInput");
const voiceSelect = document.getElementById("voiceSelect");
const rateInput = document.getElementById("rate");
const pitchInput = document.getElementById("pitch");

const rateValue = document.getElementById("rateValue");
const pitchValue = document.getElementById("pitchValue");

const speakBtn = document.getElementById("speakBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const stopBtn = document.getElementById("stopBtn");

const message = document.getElementById("message");

// Speech synthesis setup
const synth = window.speechSynthesis;
let voices = [];

// Load available voices
function loadVoices() {
  voices = synth.getVoices();

  voiceSelect.replaceChildren();

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Default Voice";
  voiceSelect.appendChild(defaultOption);

  voices.forEach((voice, index) => {
    const option = document.createElement("option");

    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;

    voiceSelect.appendChild(option);
  });
}

// Load voices when available
loadVoices();

if (typeof synth.onvoiceschanged !== "undefined") {
  synth.onvoiceschanged = loadVoices;
}

// Update speaking rate
rateInput.addEventListener("input", () => {
  rateValue.textContent = Number(rateInput.value).toFixed(1);
});

// Update pitch
pitchInput.addEventListener("input", () => {
  pitchValue.textContent = Number(pitchInput.value).toFixed(1);
});

// Speak text
speakBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  if (!text) {
    message.textContent = "Please enter some text first.";
    return;
  }

  // Stop previous speech
  synth.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  // Set speech settings
  speech.rate = Number(rateInput.value);
  speech.pitch = Number(pitchInput.value);

  // Select voice
  if (voiceSelect.value !== "") {
    speech.voice = voices[Number(voiceSelect.value)];
  }

  // Speech events
  speech.onstart = () => {
    message.textContent = "Speaking...";
  };

  speech.onend = () => {
    message.textContent = "Finished speaking!";
  };

  speech.onerror = () => {
    message.textContent = "Something went wrong while speaking.";
  };

  synth.speak(speech);
});

// Pause speech
pauseBtn.addEventListener("click", () => {
  if (synth.speaking && !synth.paused) {
    synth.pause();
    message.textContent = "Speech paused.";
  }
});

// Resume speech
resumeBtn.addEventListener("click", () => {
  if (synth.paused) {
    synth.resume();
    message.textContent = "Speech resumed.";
  }
});

// Stop speech
stopBtn.addEventListener("click", () => {
  synth.cancel();
  message.textContent = "Speech stopped.";
});
