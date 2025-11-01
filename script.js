const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeControl = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

const songs = [
    {
        title: "Song One",
        artist: "Artist A",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "pop.jpg"
    },
    {
        title: "Song Two",
        artist: "Artist B",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "pop.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "pop.jpg"
    }
];

let currentSongIndex = 0;
let isPlaying = false;

// Populate Playlist
songs.forEach((song, index) => {
    const li = document.createElement('li');
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener('click', () => {
        loadSong(index);
        playSong();
    });
    playlistEl.appendChild(li);
});

function updatePlaylist() {
    const items = playlistEl.querySelectorAll('li');
    items.forEach((li, index) => {
        li.classList.toggle('active', index === currentSongIndex);
    });
}

function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;
    currentSongIndex = index;
    updatePlaylist();
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶️";
}

playBtn.addEventListener('click', () => {
    isPlaying ? pauseSong() : playSong();
});

prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
});

nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
});

// Update Progress
audio.addEventListener('timeupdate', () => {
    progress.value = audio.currentTime;
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

// Set duration once metadata is loaded
audio.addEventListener('loadedmetadata', () => {
    progress.max = audio.duration;
    durationEl.textContent = formatTime(audio.duration);
});

// Seek functionality
progress.addEventListener('input', () => {
    audio.currentTime = progress.value;
});

// Volume control
volumeControl.addEventListener('input', () => {
    audio.volume = volumeControl.value;
});

// Autoplay next song
audio.addEventListener('ended', () => {
    nextBtn.click();
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' + sec : sec}`;
}

// Load initial song
loadSong(currentSongIndex);
