// Get button elements
const stringButtons = {
  E: document.getElementById('stringE'),
  A: document.getElementById('stringA'),
  D: document.getElementById('stringD'),
  G: document.getElementById('stringG'),
  B: document.getElementById('stringB'),
  e: document.getElementById('stringE1')
};

// Create audio elements for each string
const audioFiles = {
  E: new Audio(guitarTunerData.pluginUrl + 'sounds/E6.mp3'),
  A: new Audio(guitarTunerData.pluginUrl + 'sounds/A5.mp3'),
  D: new Audio(guitarTunerData.pluginUrl + 'sounds/D4.mp3'),
  G: new Audio(guitarTunerData.pluginUrl + 'sounds/G3.mp3'),
  B: new Audio(guitarTunerData.pluginUrl + 'sounds/B2.mp3'),
  e: new Audio(guitarTunerData.pluginUrl + 'sounds/E1.mp3')
};

let currentPlaying = null;
let currentActiveButton = null;


function toggleSound(string) {

  if (currentPlaying) {
    currentPlaying.pause();
    currentPlaying.currentTime = 0;
  }
  if (currentActiveButton) {
    currentActiveButton.classList.remove('active');
  }
  if (currentPlaying !== audioFiles[string]) {
    audioFiles[string].loop = true;
    audioFiles[string].play();
    currentPlaying = audioFiles[string];

    currentActiveButton = stringButtons[string];
    currentActiveButton.classList.add('active');
  } else {
    currentPlaying = null;
    currentActiveButton = null;
  }
}

for (let string in stringButtons) {
  stringButtons[string].addEventListener('click', () => toggleSound(string));
}
