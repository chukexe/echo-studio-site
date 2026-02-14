// Demo: populate voices and speak using Web Speech API
document.addEventListener("DOMContentLoaded", () => {
  const synth = window.speechSynthesis;
  const voiceSelect = document.getElementById("voice-select");
  const speakBtn = document.getElementById("speak-btn");
  const demoText = document.getElementById("demo-text");
  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();

  function populateVoices() {
    const voices = synth.getVoices();
    voiceSelect.innerHTML = "";
    voices.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} — ${v.lang}`;
      voiceSelect.appendChild(opt);
    });
  }

  populateVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = populateVoices;
  }

  speakBtn.addEventListener("click", () => {
    const text = demoText.value.trim();
    if (!text) return;
    const utter = new SpeechSynthesisUtterance(text);
    const selected = voiceSelect.value;
    const voices = synth.getVoices();
    const v = voices.find(x => x.name === selected);
    if (v) utter.voice = v;
    utter.rate = 1;
    synth.cancel();
    synth.speak(utter);
  });

  // Mock clone form handling (client-side only)
  const cloneForm = document.getElementById("clone-form");
  const cloneResult = document.getElementById("clone-result");
  cloneForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const consent = document.getElementById("consent").value;
    const sample = document.getElementById("sample").files[0];
    // Basic client-side validation and simulation
    if (!email || !consent) {
      cloneResult.textContent = "Please provide email and consent text.";
      return;
    }
    cloneResult.textContent = "Creating mock clone request…";
    setTimeout(() => {
      const id = "mock-" + Math.random().toString(36).slice(2,9);
      cloneResult.innerHTML = `<strong>Mock request created</strong><div>Request ID: ${id}</div><div>Email: ${email}</div><div>Sample: ${sample ? sample.name : "No file selected (local only)"}</div><div class="small">This is a client-side demo only; no data was uploaded.</div>`;
    }, 900);
  });
});
