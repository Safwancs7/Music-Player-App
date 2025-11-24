const songs = [
  { name: "song1", title: "Sweet Life (Luxury Chill)", cover: "cover1.png" },
  { name: "song2", title: "Hype | Drill Music", cover: "cover2.png" },
  { name: "song3", title: "Groovy Vibe", cover: "cover3.png" }
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const playBtn = document.getElementById("playBtn");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const playlist = document.getElementById("playlist");

let index = 0;

// Load Playlist
songs.forEach((song, i) => {
  const div = document.createElement("div");
  div.classList.add("song");
  div.innerText = song.title;
  div.onclick = () => changeSong(i);
  playlist.appendChild(div);
});

function updatePlaylist() {
  document.querySelectorAll(".song").forEach((s, i) => {
    s.classList.toggle("active", i === index);
  });
}

// Load Song
function loadSong() {
  const song = songs[index];
  title.innerText = song.title;
  cover.src = `images/${song.cover}`;
  audio.src = `songs/${song.name}.mp3`;
  updatePlaylist();
}
loadSong();

// Controls
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.innerHTML = "⏸";
  } else {
    audio.pause();
    playBtn.innerHTML = "▶";
  }
}

function nextTrack() {
  index = (index + 1) % songs.length;
  loadSong();
  audio.play();
  playBtn.innerHTML = "⏸";
}

function prevTrack() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong();
  audio.play();
  playBtn.innerHTML = "⏸";
}

function changeSong(i) {
  index = i;
  loadSong();
  audio.play();
  playBtn.innerHTML = "⏸";
}

audio.addEventListener("timeupdate", () => {
  const { duration, currentTime } = audio;
  progress.style.width = (currentTime / duration) * 100 + "%";

  let mins = Math.floor(currentTime / 60);
  let secs = Math.floor(currentTime % 60);
  if (secs < 10) secs = "0" + secs;
  currentTimeEl.textContent = `${mins}:${secs}`;

  if (duration) {
    let dmins = Math.floor(duration / 60);
    let dsecs = Math.floor(duration % 60);
    if (dsecs < 10) dsecs = "0" + dsecs;
    durationEl.textContent = `${dmins}:${dsecs}`;
  }
});

audio.onended = nextTrack;

function setProgress(e) {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
}

function setVolume(val) {
  audio.volume = val;
}
