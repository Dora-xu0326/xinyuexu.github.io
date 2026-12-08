
let blue = document.querySelector(".blue");
let purple = document.querySelector(".purple");
let yellow = document.querySelector(".yellow");
let pink = document.querySelector(".pink");
let green = document.querySelector(".green");

let board = document.querySelector(".board");
let textarea = document.querySelector("textarea");
let pinButton = document.querySelector(".pin-button");

let selectedMood = "";
let notes = JSON.parse(localStorage.getItem("pinnedMoments")) || [];



function selectMood(button, color) {

  blue.classList.remove("selected");
  purple.classList.remove("selected");
  yellow.classList.remove("selected");
  pink.classList.remove("selected");
  green.classList.remove("selected");

  button.classList.add("selected");
  selectedMood = color;

}

blue.addEventListener("click", function() {
  selectMood(blue, "blue");
});

purple.addEventListener("click", function() {
  selectMood(purple, "purple");
});

yellow.addEventListener("click", function() {
  selectMood(yellow, "yellow");
});

pink.addEventListener("click", function() {
  selectMood(pink, "pink");
});

green.addEventListener("click", function() {
  selectMood(green, "green");
});


function createNote(color, text, date) {

  let note = document.createElement("div");
  note.classList.add("note");
  note.style.backgroundImage = "url('imgs/" + color + ".png')";

  let noteDate = document.createElement("p");
  noteDate.classList.add("date");
  noteDate.textContent = date;

  let noteText = document.createElement("p");
  noteText.textContent = text;

  note.appendChild(noteDate);
  note.appendChild(noteText);
  board.appendChild(note);

}



pinButton.addEventListener("click", function() {

  if (selectedMood === "" || textarea.value.trim() === "") {
    alert("Please pick a mood and write a note!");
    return;
  }

  let date = new Date().toLocaleDateString();
  let text = textarea.value;

  createNote(selectedMood, text, date);

  notes.push({
    color: selectedMood,
    text: text,
    date: date
  });

  localStorage.setItem("pinnedMoments", JSON.stringify(notes));

  textarea.value = "";

});


for (let i = 0; i < notes.length; i++) {

  createNote(notes[i].color, notes[i].text, notes[i].date);

}
