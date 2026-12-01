
let button = document.querySelector(".sound-button");
let synth;

async function playSound() {
  // Start the audio system after the user clicks
  await Tone.start();
  // Create the synthesizer after the first click
  if (!synth) {
    synth = new Tone.Synth().toDestination();
  }
  const now = Tone.now()
  // Play the note
  synth.triggerAttackRelease("C2", "8n");
  synth.triggerAttackRelease("E4", "8n", now + 0.5);
  synth.triggerAttackRelease("G4", "8n", now + 1);
}

button.addEventListener("click", playSound);