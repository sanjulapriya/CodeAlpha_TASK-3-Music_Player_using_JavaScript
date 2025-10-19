const songs = [
  { title: "Dreams", artist: "Joakim Karud", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Sunny", artist: "KODOMOi", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Energy", artist: "Bensound", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let currentIndex = 0;
const audio = new Audio();
audio.src = songs[currentIndex].src;

// DOM elements
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');
const volumeSlider = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');
const songSelect = document.getElementById('songSelect');

// Populate playlist and dropdown
songs.forEach((song, index) => {
  const li = document.createElement('li');
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener('click', () => { selectSong(index); });
  playlistEl.appendChild(li);

  const option = document.createElement('option');
  option.value = index;
  option.textContent = `${song.title} - ${song.artist}`;
  songSelect.appendChild(option);
});

function selectSong(index) {
  currentIndex = index;
  loadSong(currentIndex);
  playSong();
}

// Load song info
function loadSong(index) {
  audio.src = songs[index].src;
  titleEl.textContent = songs[index].title;
  artistEl.textContent = songs[index].artist;
  audio.load();
  updateActivePlaylist();
  updateDropdown();
}

// Play & Pause
function playSong() { audio.play(); playBtn.textContent = '⏸️'; }
function pauseSong() { audio.pause(); playBtn.textContent = '▶️'; }

playBtn.addEventListener('click', () => {
  if (audio.paused) playSong();
  else pauseSong();
});

// Next & Previous
function nextSong() { currentIndex = (currentIndex + 1) % songs.length; loadSong(currentIndex); playSong(); }
function prevSong() { currentIndex = (currentIndex - 1 + songs.length) % songs.length; loadSong(currentIndex); playSong(); }

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Update progress bar & times
audio.addEventListener('timeupdate', () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent || 0;

  const m = Math.floor(audio.currentTime / 60);
  const s = Math.floor(audio.currentTime % 60).toString().padStart(2,'0');
  currentTimeEl.textContent = `${m}:${s}`;

  const tm = Math.floor(audio.duration / 60) || 0;
  const ts = Math.floor(audio.duration % 60).toString().padStart(2,'0') || '00';
  totalDurationEl.textContent = `${tm}:${ts}`;
});

// Seek progress
progress.addEventListener('input', () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume control
volumeSlider.addEventListener('input', () => { audio.volume = volumeSlider.value; });

// Autoplay next song
audio.addEventListener('ended', nextSong);

// Update playlist highlight
function updateActivePlaylist() {
  Array.from(playlistEl.children).forEach((li, idx) => {
    li.classList.toggle('active', idx === currentIndex);
  });
}

// Update dropdown to match current song
function updateDropdown() {
  songSelect.value = currentIndex;
}

// Dropdown selection
songSelect.addEventListener('change', () => {
  selectSong(Number(songSelect.value));
});

// Initial load
loadSong(currentIndex);
updateDropdown();
