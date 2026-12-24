const tracks = [
  { name: "Amio Thaki Jege", artist: "Bangla Song", src: "musics/Amio Thaki Jege - Recall ( Album_ Onnothay ).m4a", img: "img/amithaki.jpg" },
  { name: "Bahara", artist: "Hindi Song", src: "musics/Bahara Full Video - I Hate Luv Storys_Sonam Kapoor, Imran_Shreya Ghoshal, Sona M.m4a", img: "img/I-Hate-Luv-Storys-Hindi-2010-20190603134705-500x500.jpg" },
  { name: "Ganja Gun", artist: "Bob Marley", src: "musics/Bob Marley - Ganja Gun.m4a", img: "img/size_m.jpg" },
  { name: "Chader Sathe", artist: "Classic Bangla", src: "musics/Chader Sathe _ চাঁদের সাথে আমি _ Jafor Iqbal & Anju _ Runa & Andrew _ Ashirbad _.m4a", img: "img/maxresdefault.jpg" },
  { name: "Cholo Brishtite Bhiji", artist: "Habib Wahid", src: "musics/Cholo Brishti Te bhiji _ Amar Ache Jol _ Movie Song _ আমার আছে জল । Habib Wahid .m4a", img: "img/artworks-000034945012-kwmls7-t500x500.jpg" },
  { name: "Fix You", artist: "Coldplay", src: "musics/Coldplay - Fix You (Official Video).m4a", img: "img/images.jpg" },
  { name: "The Scientist", artist: "Coldplay", src: "musics/coldplay the scintist.m4a", img: "img/images.jpg" },
  { name: "Dil Laga Liya", artist: "Bollywood", src: "musics/Dil Laga Liya Maine Tumse Pyaar Karke _ अलका याग्निक उदित नारायण _ प्रिटी ज़िंटा.m4a", img: "img/maxresdefault (1).jpg" },
  { name: "Dil Se Dil", artist: "Bollywood", src: "musics/Dil Se Dil - Official Music Video _ Sita Ramam _ Vishal Chandrashekhar _ Shashwa.m4a", img: "img/Sita-Ramam-Hindi-Original-Motion-Picture-Soundtrack-Hindi-2022-20220905152715-500x500.jpg" },
  { name: "Poem of Allama Iqbal", artist: "Gazal", src: "musics/Enchanting poems of Allama Iqbal _ আল্লামা ইকবালের মুগ্ধকরা কবিতা _ Allama Iqbal.m4a", img: "img/allama-iqbal.png" },
  { name: "Neel Jochona", artist: "Ferdous Wahid", src: "musics/Ferdous Wahid _ Neel Jochona _ নীল জোছনা _ Official Music Video _ Sangeeta.m4a", img: "img/images (1).jpg" },
  { name: "Nightcall", artist: "Kavinsky", src: "musics/Kavinsky - Nightcall (Without the robot voice) - Short Version (ZM Musics).m4a", img: "img/Kavinsky_Nightcall_2010.png" },
  { name: "Killiye Killiye", artist: "Hindi Song", src: "musics/Kiliye Kiliye _ Guts Come Closer _ Dj Sekhar _ S Janaki _ Full Version.mp3", img: "img/Ji-Malayalam-2023-20230817231705-500x500.jpg" },
  { name: "The Show", artist: "Lenka", src: "musics/lenka-the show.m4a", img: "img/Lenka_-_The_Show.jpg" },
  { name: "Buttercup", artist: "Jack Stauber", src: "musics/MV _ Jack Stauber - Buttercup.m4a", img: "img/maxresdefault (2).jpg" },
  { name: "O Mahi O Mahi", artist: "Bollywood", src: "musics/O Mahi O Mahi(PagalWorld.com.cm).mp3", img: "img/O-Maahi-From-Dunki-Hindi-2023-20231211171007-150x150.jpg" },
  { name: "O Mon Pakhi", artist: "Bangla Song", src: "musics/O Mon Pakhi _ Mon Je Kore Uru Uru _ Koel _ Hiraan _ Shreya Ghoshal _ Rana Majumd.m4a", img: "img/Mon-Je-Kore-Uru-Uru-Bengali-2020-20201203174912-500x500.jpg" },
  { name: "Ore Nil Doriya", artist: "Bangla Song", src: "musics/Ore Nil Doriya│Sareng Bou│Farooque│Kabori Sarwar│Bangla Old Movie Song.m4a", img: "img/hqdefault.jpg" },
  { name: "Paap Jomai", artist: "Chirkut", src: "musics/Paap Jomai Chirkut Song Aynabaji, Aynabaji Movie Song , Chonchol (1).m4a", img: "img/artworks-000187882182-kyqs04-t500x500.jpg" },
  { name: "Chandi Jaisa Rang", artist: "Pankaj Udhas", src: "musics/Pankaj Udhas - Chandi Jaisa Rang.m4a", img: "img/The-Very-Best-Of-Pankaj-Udhas-Live-Vol-3-Hindi-1991-20190924060931-500x500.jpg" },
  { name: "Learning to Fly", artist: "Pink Floyd", src: "musics/Pink Floyd - Learning To Fly (Official Music Video HD).m4a", img: "img/sddefault.jpg" },
  { name: "Sajde", artist: "Hindi Song", src: "musics/sajde (slowed & reverb).m4a", img: "img/images (2).jpg" },
  { name: "Fields of Gold", artist: "Sting", src: "musics/Sting - Fields Of Gold.mp3", img: "img/Fields-of-gold-sting.jpg" },
  { name: "Tera Ban Jaunga", artist: "Hindi Song", src: "musics/tera ban jaunga (slowed & reverb).m4a", img: "img/artworks-000575101799-retbj9-t500x500.jpg" },
  { name: "Memory Reboot", artist: "VØJ, Narvent", src: "musics/VØJ, Narvent - Memory Reboot (4K Music Video).m4a", img: "img/artworks-8zY79hHzgzoNqx9O-qPGziw-t500x500.jpg" },
  { name: "Yellow", artist: "Coldplay", src: "musics/yellow.mp3", img: "img/Yellow_cover_art.jpg" },
  { name: "80's Morning Show", artist: "Bangla Song", src: "musics/মনে পড়ে ৮০ দশকের বিটিভির সেই সুর। 80's morning show music of Bangladesh Televisi.m4a", img: "img/unnamed.png" }
];

const audio = new Audio();
const elements = {
  app: document.querySelector(".music-app"),
  trackList: document.querySelector("#track-list"),
  search: document.querySelector("#music-search"),
  searchClear: document.querySelector("#search-clear"),
  viewButtons: [...document.querySelectorAll("[data-view]")],
  views: [...document.querySelectorAll("[data-view-panel]")],
  play: document.querySelector("#play-button"),
  previous: document.querySelector("#previous-button"),
  next: document.querySelector("#next-button"),
  shuffle: document.querySelector("#shuffle-button"),
  repeat: document.querySelector("#repeat-button"),
  favorite: document.querySelector("#favorite-button"),
  timeline: document.querySelector("#timeline"),
  volume: document.querySelector("#volume"),
  currentTime: document.querySelector("#current-time"),
  duration: document.querySelector("#duration"),
  title: document.querySelector("#now-playing-title"),
  artist: document.querySelector("#now-playing-artist"),
  cover: document.querySelector("#now-playing-cover"),
  status: document.querySelector("#player-status"),
  trackCount: document.querySelector("#track-count")
};

let queue = tracks.map((_, index) => index);
let currentIndex = 0;
let repeatMode = "off";
let shuffleEnabled = false;
let favorites = new Set(JSON.parse(localStorage.getItem("music-favorites") || "[]"));
let timelineFrame = 0;
let isSeeking = false;

function escapeHtml(value) {
  const node = document.createTextNode(value);
  const span = document.createElement("span");
  span.append(node);
  return span.innerHTML;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function saveFavorites() {
  localStorage.setItem("music-favorites", JSON.stringify([...favorites]));
}

function trackCard(track, index) {
  const isFavorite = favorites.has(index);
  return `
    <article class="track-card" data-track="${index}">
      <button class="track-main" type="button" aria-label="Play ${escapeHtml(track.name)}">
        <img src="${escapeHtml(track.img)}" alt="" loading="lazy">
        <span>
          <strong>${escapeHtml(track.name)}</strong>
          <small>${escapeHtml(track.artist)}</small>
        </span>
      </button>
      <button class="favorite-card ${isFavorite ? "active" : ""}" type="button"
        data-favorite="${index}" aria-label="${isFavorite ? "Remove" : "Add"} ${escapeHtml(track.name)} ${isFavorite ? "from" : "to"} favorites"
        aria-pressed="${isFavorite}">${icon("heart")}</button>
    </article>`;
}

function renderTracks(filter = "") {
  const query = filter.trim().toLowerCase();
  let indexes = queue;
  if (elements.app.dataset.view === "favorites") {
    indexes = indexes.filter(index => favorites.has(index));
  } else if (elements.app.dataset.view === "queue") {
    indexes = [...queue];
  }
  indexes = indexes.filter(index => {
    const track = tracks[index];
    return `${track.name} ${track.artist}`.toLowerCase().includes(query);
  });
  elements.trackList.innerHTML = indexes.map(index => trackCard(tracks[index], index)).join("");
  elements.trackCount.textContent = `${indexes.length} ${indexes.length === 1 ? "TRACK" : "TRACKS"}`;
  if (!indexes.length) {
    elements.trackList.innerHTML = `<p class="empty-state">${filter ? "No tracks match your search." : elements.app.dataset.view === "favorites" ? "Save a few favorites and they’ll show up here." : "Your queue is empty."}</p>`;
  }
}

function updatePlayerInfo(index) {
  const track = tracks[index];
  elements.title.textContent = track.name;
  elements.artist.textContent = track.artist;
  elements.cover.src = track.img;
  elements.cover.alt = `Cover art for ${track.name}`;
  document.title = `${track.name} — Music App`;
  elements.favorite.innerHTML = icon("heart");
  elements.favorite.classList.toggle("active", favorites.has(index));
  elements.favorite.setAttribute("aria-pressed", String(favorites.has(index)));
}

async function playTrack(index, autoplay = true) {
  if (!tracks[index]) return;
  currentIndex = index;
  updatePlayerInfo(index);
  document.querySelector(".player").classList.add("loading");
  elements.status.textContent = `Loading ${tracks[index].name}`;
  if (audio.src !== new URL(tracks[index].src, window.location.href).href) {
    audio.src = tracks[index].src;
    audio.load();
  }
  if (autoplay) {
    try {
      await audio.play();
      elements.status.textContent = `Playing ${tracks[index].name}`;
    } catch {
      elements.status.textContent = `Ready to play ${tracks[index].name}`;
    }
  }
  preloadAdjacent(index);
  renderTracks(elements.search.value);
}

function preloadAdjacent(index) {
  const position = queue.indexOf(index);
  if (position < 0) return;
  [queue[position + 1], queue[position - 1]].filter(value => value !== undefined).forEach(value => {
    const preload = new Audio();
    preload.preload = "metadata";
    preload.src = tracks[value].src;
  });
}

function updateTimeline() {
  if (!isSeeking && audio.duration) {
    elements.timeline.value = (audio.currentTime / audio.duration) * 100;
    elements.timeline.style.setProperty("--progress", `${elements.timeline.value}%`);
    elements.currentTime.textContent = formatTime(audio.currentTime);
  }
  if (!audio.paused) timelineFrame = requestAnimationFrame(updateTimeline);
}

function togglePlayback() {
  if (!audio.src) {
    playTrack(currentIndex);
  } else if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
}

function moveTrack(direction) {
  if (shuffleEnabled) {
    const choices = queue.filter(index => index !== currentIndex);
    playTrack(choices[Math.floor(Math.random() * choices.length)] ?? currentIndex);
    return;
  }
  const position = queue.indexOf(currentIndex);
  const nextPosition = (position + direction + queue.length) % queue.length;
  playTrack(queue[nextPosition]);
}

elements.trackList.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const index = Number(favoriteButton.dataset.favorite);
    favorites.has(index) ? favorites.delete(index) : favorites.add(index);
    saveFavorites();
    updatePlayerInfo(currentIndex);
    renderTracks(elements.search.value);
    return;
  }
  const card = event.target.closest("[data-track]");
  if (card) playTrack(Number(card.dataset.track));
});

elements.search.addEventListener("input", event => renderTracks(event.target.value));
elements.searchClear.addEventListener("click", () => {
  elements.search.value = "";
  elements.search.focus();
  renderTracks();
});

elements.viewButtons.forEach(button => button.addEventListener("click", () => {
  const view = button.dataset.view;
  elements.app.dataset.view = view;
  elements.viewButtons.forEach(item => {
    item.classList.toggle("active", item === button);
    item.setAttribute("aria-current", item === button ? "page" : "false");
  });
  elements.views.forEach(panel => panel.hidden = panel.dataset.viewPanel !== view);
  renderTracks(elements.search.value);
}));

elements.play.addEventListener("click", togglePlayback);
elements.previous.addEventListener("click", () => moveTrack(-1));
elements.next.addEventListener("click", () => moveTrack(1));

elements.shuffle.addEventListener("click", () => {
  shuffleEnabled = !shuffleEnabled;
  elements.shuffle.classList.toggle("active", shuffleEnabled);
  elements.shuffle.setAttribute("aria-pressed", String(shuffleEnabled));
  elements.status.textContent = `Shuffle ${shuffleEnabled ? "on" : "off"}`;
});

elements.repeat.addEventListener("click", () => {
  repeatMode = repeatMode === "off" ? "all" : repeatMode === "all" ? "one" : "off";
  audio.loop = repeatMode === "one";
  elements.repeat.classList.toggle("active", repeatMode !== "off");
  elements.repeat.dataset.mode = repeatMode;
  elements.repeat.setAttribute("aria-pressed", String(repeatMode !== "off"));
  elements.repeat.setAttribute("aria-label", `Repeat: ${repeatMode}`);
  elements.status.textContent = `Repeat ${repeatMode}`;
});

elements.favorite.addEventListener("click", () => {
  favorites.has(currentIndex) ? favorites.delete(currentIndex) : favorites.add(currentIndex);
  saveFavorites();
  updatePlayerInfo(currentIndex);
  renderTracks(elements.search.value);
});

audio.addEventListener("play", () => {
  elements.play.innerHTML = icon("pause");
  elements.play.setAttribute("aria-label", "Pause");
  cancelAnimationFrame(timelineFrame);
  updateTimeline();
});
audio.addEventListener("pause", () => {
  elements.play.innerHTML = icon("play");
  elements.play.setAttribute("aria-label", "Play");
  cancelAnimationFrame(timelineFrame);
});
audio.addEventListener("timeupdate", () => {
  elements.duration.textContent = formatTime(audio.duration);
});
audio.addEventListener("canplay", () => {
  document.querySelector(".player").classList.remove("loading");
  elements.status.textContent = `${tracks[currentIndex].name} ready`;
});
audio.addEventListener("waiting", () => {
  document.querySelector(".player").classList.add("buffering");
  elements.status.textContent = "Buffering";
});
audio.addEventListener("playing", () => {
  document.querySelector(".player").classList.remove("buffering", "loading");
});
audio.addEventListener("ended", () => {
  if (repeatMode === "one") {
    audio.play();
  } else {
    const position = queue.indexOf(currentIndex);
    if (position < queue.length - 1) moveTrack(1);
    else if (repeatMode === "all") playTrack(queue[0]);
  }
});
audio.addEventListener("error", () => {
  elements.status.textContent = "This track could not be loaded.";
});

elements.timeline.addEventListener("input", () => {
  isSeeking = true;
  elements.timeline.style.setProperty("--progress", `${elements.timeline.value}%`);
  if (Number.isFinite(audio.duration)) {
    elements.currentTime.textContent = formatTime((elements.timeline.value / 100) * audio.duration);
  }
});
elements.timeline.addEventListener("change", () => {
  if (Number.isFinite(audio.duration)) audio.currentTime = (elements.timeline.value / 100) * audio.duration;
  isSeeking = false;
});
elements.volume.addEventListener("input", () => {
  audio.volume = Number(elements.volume.value);
});

document.addEventListener("keydown", event => {
  if (event.target.matches("input")) return;
  if (event.code === "Space") {
    event.preventDefault();
    togglePlayback();
  } else if (event.code === "ArrowRight") {
    moveTrack(1);
  } else if (event.code === "ArrowLeft") {
    moveTrack(-1);
  }
});

audio.volume = Number(elements.volume.value);
elements.app.dataset.view = "all";
renderTracks();
updatePlayerInfo(currentIndex);
