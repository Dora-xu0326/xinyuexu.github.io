
let goose = document.querySelector(".goose");
let cat = document.querySelector(".cat");
let dog = document.querySelector(".dog");

let stopButton = document.querySelector(".stop-button");


let gooseSound = new Tone.Player("audio/goose.mp3").toDestination();
let catSound = new Tone.Player("audio/cat.mp3").toDestination();
let dogSound = new Tone.Player("audio/dog.mp3").toDestination();


gooseSound.loop = true;
catSound.loop = true;
dogSound.loop = true;


async function playAnimal(animal, sound) {

  await Tone.start();
  await Tone.loaded();

  if (animal.classList.contains("singing")) {
    sound.stop();
    animal.classList.remove("singing");
  } else {
    sound.start();
    animal.classList.add("singing");
  }

}


goose.addEventListener("click", function() {
  playAnimal(goose, gooseSound);
});

cat.addEventListener("click", function() {
  playAnimal(cat, catSound);
});

dog.addEventListener("click", function() {
  playAnimal(dog, dogSound);
});


function stopAll() {

  gooseSound.stop();
  catSound.stop();
  dogSound.stop();

  goose.classList.remove("singing");
  cat.classList.remove("singing");
  dog.classList.remove("singing");

}

stopButton.addEventListener("click", stopAll);

