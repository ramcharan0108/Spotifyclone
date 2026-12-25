/* ==========================================================================
   SONORA — Spotify-Inspired Music Streaming Web App
   Vanilla JavaScript • HTML5 Audio API • LocalStorage • Bootstrap 5 Modals
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CATALOG DATA (Local royalty-free audio & generated high-res artwork)
     ------------------------------------------------------------------------ */
  const ARTWORK_OPTIONS = [
    'assets/images/album-neon.jpg',
    'assets/images/album-lofi.jpg',
    'assets/images/album-coastal.jpg',
    'assets/images/album-house.jpg',
    'assets/images/album-acoustic.jpg',
    'assets/images/album-cosmos.jpg',
    'assets/images/album-jazz.jpg'
  ];

  const ARTISTS = [
    {
      id: 'maya-voss',
      name: 'Maya Voss',
      image: 'assets/images/artist-maya.jpg',
      genre: 'Synthwave • Dream Pop',
      monthlyListeners: '4.8M',
      tint: 'rgba(138, 66, 245, 0.34)',
      bio: 'Midnight synth architect blending analog warmth, neon rain atmospheres, and iridescent vocal hooks.'
    },
    {
      id: 'kael-rivera',
      name: 'Kael Rivera',
      image: 'assets/images/artist-kael.jpg',
      genre: 'Lo-Fi Chill • Nu-Jazz',
      monthlyListeners: '3.2M',
      tint: 'rgba(214, 134, 48, 0.32)',
      bio: 'Late-night beatmaker crafting dusty electric piano chords, vinyl crackle, and swung headphone grooves.'
    },
    {
      id: 'solara',
      name: 'Solara',
      image: 'assets/images/artist-solara.jpg',
      genre: 'Tropical Indie • Acoustic',
      monthlyListeners: '2.9M',
      tint: 'rgba(28, 168, 152, 0.32)',
      bio: 'Coastal indie storyteller known for sunlit harmonies, golden-hour guitar plucks, and breezy rhythms.'
    },
    {
      id: 'niko-hale',
      name: 'Niko Hale',
      image: 'assets/images/artist-niko.jpg',
      genre: 'Deep House • Minimal',
      monthlyListeners: '5.4M',
      tint: 'rgba(29, 185, 84, 0.32)',
      bio: 'Underground club selector delivering hypnotic basslines, crisp percussion, and emerald-lit euphoria.'
    },
    {
      id: 'elias-thorne',
      name: 'Elias Thorne',
      image: 'assets/images/album-acoustic.jpg',
      genre: 'Indie Folk',
      monthlyListeners: '1.6M',
      tint: 'rgba(54, 122, 86, 0.34)',
      bio: 'Nordic-inspired composer weaving delicate acoustic arpeggios and misty forest soundscapes.'
    },
    {
      id: 'aetheris',
      name: 'Aetheris',
      image: 'assets/images/album-cosmos.jpg',
      genre: 'Ambient Electronic',
      monthlyListeners: '2.1M',
      tint: 'rgba(68, 92, 212, 0.34)',
      bio: 'Minimalist sound designer exploring spacious crystalline pads and serene nocturnal melodies.'
    }
  ];

  const ALBUMS = [
    {
      id: 'after-hours-echo',
      title: 'After Hours Echo',
      artistId: 'maya-voss',
      year: 2025,
      genre: 'Synthwave',
      cover: 'assets/images/album-neon.jpg',
      tint: 'rgba(62, 118, 198, 0.36)',
      songs: ['midnight-neon', 'starlight-motel', 'chrome-sunset']
    },
    {
      id: 'paper-umbrellas',
      title: 'Paper Umbrellas',
      artistId: 'kael-rivera',
      year: 2025,
      genre: 'Lo-Fi Chill',
      cover: 'assets/images/album-lofi.jpg',
      tint: 'rgba(196, 118, 52, 0.34)',
      songs: ['velvet-rain', 'paper-umbrellas', 'blue-note-alley']
    },
    {
      id: 'coastal-drift',
      title: 'Coastal Drift',
      artistId: 'solara',
      year: 2024,
      genre: 'Tropical Indie',
      cover: 'assets/images/album-coastal.jpg',
      tint: 'rgba(32, 152, 156, 0.34)',
      songs: ['golden-horizon', 'coastal-drift']
    },
    {
      id: 'deep-static',
      title: 'Deep Static',
      artistId: 'niko-hale',
      year: 2026,
      genre: 'Deep House',
      cover: 'assets/images/album-house.jpg',
      tint: 'rgba(29, 185, 84, 0.34)',
      songs: ['emerald-pulse', 'deep-static']
    },
    {
      id: 'quiet-pines',
      title: 'Quiet Pines',
      artistId: 'elias-thorne',
      year: 2024,
      genre: 'Indie Folk',
      cover: 'assets/images/album-acoustic.jpg',
      tint: 'rgba(58, 128, 86, 0.36)',
      songs: ['quiet-pines']
    },
    {
      id: 'orbital-gardens',
      title: 'Orbital Gardens',
      artistId: 'aetheris',
      year: 2026,
      genre: 'Ambient Electronic',
      cover: 'assets/images/album-cosmos.jpg',
      tint: 'rgba(78, 84, 200, 0.36)',
      songs: ['orbital-gardens']
    }
  ];

  const SONGS = [
    {
      id: 'midnight-neon',
      title: 'Midnight Neon',
      artistId: 'maya-voss',
      albumId: 'after-hours-echo',
      genre: 'Synthwave',
      duration: 26,
      plays: '18,420,190',
      cover: 'assets/images/album-neon.jpg',
      audio: 'assets/songs/midnight-neon.wav',
      tint: 'rgba(40, 146, 178, 0.36)'
    },
    {
      id: 'velvet-rain',
      title: 'Velvet Rain',
      artistId: 'kael-rivera',
      albumId: 'paper-umbrellas',
      genre: 'Lo-Fi Chill',
      duration: 25,
      plays: '14,890,412',
      cover: 'assets/images/album-lofi.jpg',
      audio: 'assets/songs/velvet-rain.wav',
      tint: 'rgba(196, 118, 52, 0.35)'
    },
    {
      id: 'golden-horizon',
      title: 'Golden Horizon',
      artistId: 'solara',
      albumId: 'coastal-drift',
      genre: 'Tropical Indie',
      duration: 24,
      plays: '11,234,088',
      cover: 'assets/images/album-coastal.jpg',
      audio: 'assets/songs/golden-horizon.wav',
      tint: 'rgba(218, 128, 92, 0.34)'
    },
    {
      id: 'emerald-pulse',
      title: 'Emerald Pulse',
      artistId: 'niko-hale',
      albumId: 'deep-static',
      genre: 'Deep House',
      duration: 24,
      plays: '22,610,504',
      cover: 'assets/images/album-house.jpg',
      audio: 'assets/songs/emerald-pulse.wav',
      tint: 'rgba(29, 185, 84, 0.36)'
    },
    {
      id: 'starlight-motel',
      title: 'Starlight Motel',
      artistId: 'maya-voss',
      albumId: 'after-hours-echo',
      genre: 'Dream Pop',
      duration: 26,
      plays: '9,745,210',
      cover: 'assets/images/album-neon.jpg',
      audio: 'assets/songs/starlight-motel.wav',
      tint: 'rgba(122, 68, 224, 0.36)'
    },
    {
      id: 'paper-umbrellas',
      title: 'Paper Umbrellas',
      artistId: 'kael-rivera',
      albumId: 'paper-umbrellas',
      genre: 'Chillhop',
      duration: 23,
      plays: '12,008,339',
      cover: 'assets/images/album-lofi.jpg',
      audio: 'assets/songs/paper-umbrellas.wav',
      tint: 'rgba(182, 108, 46, 0.34)'
    },
    {
      id: 'coastal-drift',
      title: 'Coastal Drift',
      artistId: 'solara',
      albumId: 'coastal-drift',
      genre: 'Acoustic Indie',
      duration: 25,
      plays: '8,312,990',
      cover: 'assets/images/album-coastal.jpg',
      audio: 'assets/songs/coastal-drift.wav',
      tint: 'rgba(30, 150, 154, 0.34)'
    },
    {
      id: 'deep-static',
      title: 'Deep Static',
      artistId: 'niko-hale',
      albumId: 'deep-static',
      genre: 'Minimal House',
      duration: 23,
      plays: '16,540,775',
      cover: 'assets/images/album-house.jpg',
      audio: 'assets/songs/deep-static.wav',
      tint: 'rgba(20, 165, 92, 0.36)'
    },
    {
      id: 'quiet-pines',
      title: 'Quiet Pines',
      artistId: 'elias-thorne',
      albumId: 'quiet-pines',
      genre: 'Indie Folk',
      duration: 27,
      plays: '6,842,101',
      cover: 'assets/images/album-acoustic.jpg',
      audio: 'assets/songs/quiet-pines.wav',
      tint: 'rgba(54, 128, 86, 0.36)'
    },
    {
      id: 'orbital-gardens',
      title: 'Orbital Gardens',
      artistId: 'aetheris',
      albumId: 'orbital-gardens',
      genre: 'Ambient Electronic',
      duration: 28,
      plays: '10,120,455',
      cover: 'assets/images/album-cosmos.jpg',
      audio: 'assets/songs/orbital-gardens.wav',
      tint: 'rgba(72, 82, 206, 0.38)'
    },
    {
      id: 'chrome-sunset',
      title: 'Chrome Sunset',
      artistId: 'maya-voss',
      albumId: 'after-hours-echo',
      genre: 'Chillwave',
      duration: 23,
      plays: '13,205,640',
      cover: 'assets/images/album-coastal.jpg',
      audio: 'assets/songs/chrome-sunset.wav',
      tint: 'rgba(214, 88, 124, 0.36)'
    },
    {
      id: 'blue-note-alley',
      title: 'Blue Note Alley',
      artistId: 'kael-rivera',
      albumId: 'paper-umbrellas',
      genre: 'Nu-Jazz',
      duration: 22,
      plays: '7,650,912',
      cover: 'assets/images/album-jazz.jpg',
      audio: 'assets/songs/blue-note-alley.wav',
      tint: 'rgba(186, 134, 62, 0.34)'
    }
  ];

  const DEFAULT_PLAYLISTS = [
    {
      id: 'pl-night-drive',
      name: 'Night Drive Synth',
      description: 'Neon highways, analog basslines, and late-night momentum.',
      cover: 'assets/images/album-neon.jpg',
      tint: 'rgba(208, 72, 130, 0.34)',
      songs: ['midnight-neon', 'chrome-sunset', 'starlight-motel', 'emerald-pulse'],
      isCustom: false
    },
    {
      id: 'pl-midnight-study',
      name: 'Midnight Study Lo-Fi',
      description: 'Warm keys, rainy window ambience, and effortless focus.',
      cover: 'assets/images/album-lofi.jpg',
      tint: 'rgba(196, 118, 52, 0.34)',
      songs: ['velvet-rain', 'paper-umbrellas', 'blue-note-alley', 'quiet-pines'],
      isCustom: false
    },
    {
      id: 'pl-emerald-pulse',
      name: 'Emerald Club Pulse',
      description: 'Hypnotic deep house grooves curated for after-hours energy.',
      cover: 'assets/images/album-house.jpg',
      tint: 'rgba(29, 185, 84, 0.36)',
      songs: ['emerald-pulse', 'deep-static', 'midnight-neon', 'golden-horizon'],
      isCustom: false
    },
    {
      id: 'pl-morning-calm',
      name: 'Morning Calm',
      description: 'Sunlit acoustic plucks and weightless ambient horizons.',
      cover: 'assets/images/album-acoustic.jpg',
      tint: 'rgba(54, 148, 128, 0.34)',
      songs: ['quiet-pines', 'coastal-drift', 'orbital-gardens', 'golden-horizon'],
      isCustom: false
    }
  ];

  const GENRE_TILES = [
    { label: 'Synthwave', query: 'Synthwave', bg: 'linear-gradient(135deg, #6d28d9, #db2777)', cover: 'assets/images/album-neon.jpg' },
    { label: 'Lo-Fi Chill', query: 'Lo-Fi', bg: 'linear-gradient(135deg, #b45309, #78350f)', cover: 'assets/images/album-lofi.jpg' },
    { label: 'Deep House', query: 'House', bg: 'linear-gradient(135deg, #059669, #064e3b)', cover: 'assets/images/album-house.jpg' },
    { label: 'Indie & Folk', query: 'Indie', bg: 'linear-gradient(135deg, #0d9488, #115e59)', cover: 'assets/images/album-coastal.jpg' },
    { label: 'Nu-Jazz', query: 'Jazz', bg: 'linear-gradient(135deg, #a16207, #451a03)', cover: 'assets/images/album-jazz.jpg' },
    { label: 'Ambient', query: 'Ambient', bg: 'linear-gradient(135deg, #3730a3, #1e1b4b)', cover: 'assets/images/album-cosmos.jpg' }
  ];

  /* ------------------------------------------------------------------------
     2. LOCAL STORAGE & APPLICATION STATE
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'sonora_music_state_v1';

  const defaultState = {
    userName: 'Alex Rivera',
    likedSongs: ['midnight-neon', 'velvet-rain', 'emerald-pulse'],
    playlists: JSON.parse(JSON.stringify(DEFAULT_PLAYLISTS)),
    recentlyPlayed: [
      { id: 'midnight-neon', playedAt: Date.now() - 1000 * 60 * 12 },
      { id: 'emerald-pulse', playedAt: Date.now() - 1000 * 60 * 35 },
      { id: 'velvet-rain', playedAt: Date.now() - 1000 * 60 * 80 },
      { id: 'golden-horizon', playedAt: Date.now() - 1000 * 60 * 140 }
    ],
    followedArtists: ['maya-voss', 'niko-hale'],
    currentSongId: 'midnight-neon',
    volume: 0.78,
    isMuted: false,
    shuffle: false,
    repeatMode: 'all', // 'off' | 'all' | 'one'
    sidebarCollapsed: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed,
        playlists: Array.isArray(parsed.playlists) && parsed.playlists.length
          ? parsed.playlists
          : JSON.parse(JSON.stringify(DEFAULT_PLAYLISTS)),
        likedSongs: Array.isArray(parsed.likedSongs) ? parsed.likedSongs : [],
        recentlyPlayed: Array.isArray(parsed.recentlyPlayed) ? parsed.recentlyPlayed : [],
        followedArtists: Array.isArray(parsed.followedArtists) ? parsed.followedArtists : []
      };
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        userName: state.userName,
        likedSongs: state.likedSongs,
        playlists: state.playlists,
        recentlyPlayed: state.recentlyPlayed,
        followedArtists: state.followedArtists,
        currentSongId: state.currentSongId,
        volume: state.volume,
        isMuted: state.isMuted,
        shuffle: state.shuffle,
        repeatMode: state.repeatMode,
        sidebarCollapsed: state.sidebarCollapsed
      }));
    } catch {
      // Ignore storage quota errors silently
    }
  }

  const state = loadState();

  // Ephemeral runtime state
  let currentRoute = { name: 'home', param: null };
  let routeHistory = [{ name: 'home', param: null }];
  let historyIndex = 0;
  let searchQuery = '';
  let homeFilter = 'all';
  let libraryFilter = 'all';
  let activeQueueTab = 'queue';
  let isPlaying = false;
  let isSeeking = false;
  let lastVolumeBeforeMute = state.volume > 0 ? state.volume : 0.78;
  let pendingAddSongId = null;
  let selectedCoverPath = ARTWORK_OPTIONS[0];
  let playbackQueue = SONGS.map(s => s.id); // Active ordered context queue

  // Audio Element
  const audio = new Audio();
  audio.preload = 'metadata';
  audio.volume = state.isMuted ? 0 : state.volume;

  // Web Audio API visualizer state (safely guarded)
  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let visualizerRaf = null;
  let visualizerUsingFallback = true;

  // Cached DOM references
  const dom = {
    appLoader: document.getElementById('appLoader'),
    appShell: document.getElementById('appShell'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    sidebarCollapseBtn: document.getElementById('sidebarCollapseBtn'),
    sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebarLikedCount: document.getElementById('sidebarLikedCount'),
    sidebarPlaylistList: document.getElementById('sidebarPlaylistList'),
    mainContent: document.getElementById('mainContent'),
    ambientBackdrop: document.getElementById('ambientBackdrop'),
    topbar: document.getElementById('topbar'),
    navBackBtn: document.getElementById('navBackBtn'),
    navForwardBtn: document.getElementById('navForwardBtn'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    globalSearchClear: document.getElementById('globalSearchClear'),
    topbarAvatar: document.getElementById('topbarAvatar'),
    topbarUserName: document.getElementById('topbarUserName'),
    notificationsBtn: document.getElementById('notificationsBtn'),
    viewContainer: document.getElementById('viewContainer'),
    scrollTopBtn: document.getElementById('scrollTopBtn'),
    queuePanel: document.getElementById('queuePanel'),
    queueCloseBtn: document.getElementById('queueCloseBtn'),
    queueBody: document.getElementById('queueBody'),
    queueToggleBtn: document.getElementById('queueToggleBtn'),
    // Player
    playerArtwork: document.getElementById('playerArtwork'),
    playerTitle: document.getElementById('playerTitle'),
    playerArtist: document.getElementById('playerArtist'),
    playerLikeBtn: document.getElementById('playerLikeBtn'),
    playerAddBtn: document.getElementById('playerAddBtn'),
    openNowPlayingBtn: document.getElementById('openNowPlayingBtn'),
    expandedViewBtn: document.getElementById('expandedViewBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    prevBtn: document.getElementById('prevBtn'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    nextBtn: document.getElementById('nextBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    currentTime: document.getElementById('currentTime'),
    totalDuration: document.getElementById('totalDuration'),
    progressBar: document.getElementById('progressBar'),
    progressFill: document.getElementById('progressFill'),
    mobileProgressFill: document.getElementById('mobileProgressFill'),
    muteBtn: document.getElementById('muteBtn'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeFill: document.getElementById('volumeFill'),
    // Modals
    playlistModalEl: document.getElementById('playlistModal'),
    playlistModalLabel: document.getElementById('playlistModalLabel'),
    playlistForm: document.getElementById('playlistForm'),
    editPlaylistId: document.getElementById('editPlaylistId'),
    playlistNameInput: document.getElementById('playlistNameInput'),
    playlistDescInput: document.getElementById('playlistDescInput'),
    playlistPreviewCover: document.getElementById('playlistPreviewCover'),
    coverPickerGrid: document.getElementById('coverPickerGrid'),
    playlistSaveBtn: document.getElementById('playlistSaveBtn'),
    addToPlaylistModalEl: document.getElementById('addToPlaylistModal'),
    addToPlaylistSongMeta: document.getElementById('addToPlaylistSongMeta'),
    addToPlaylistList: document.getElementById('addToPlaylistList'),
    quickNewPlaylistFromSongBtn: document.getElementById('quickNewPlaylistFromSongBtn'),
    nowPlayingModalEl: document.getElementById('nowPlayingModal'),
    npBgBlur: document.getElementById('npBgBlur'),
    npArtWrap: document.getElementById('npArtWrap'),
    npArtwork: document.getElementById('npArtwork'),
    npGenre: document.getElementById('npGenre'),
    npTitle: document.getElementById('npTitle'),
    npArtist: document.getElementById('npArtist'),
    npLikeBtn: document.getElementById('npLikeBtn'),
    npCurrentTime: document.getElementById('npCurrentTime'),
    npTotalDuration: document.getElementById('npTotalDuration'),
    npProgressBar: document.getElementById('npProgressBar'),
    npProgressFill: document.getElementById('npProgressFill'),
    npShuffleBtn: document.getElementById('npShuffleBtn'),
    npPrevBtn: document.getElementById('npPrevBtn'),
    npPlayPauseBtn: document.getElementById('npPlayPauseBtn'),
    npNextBtn: document.getElementById('npNextBtn'),
    npRepeatBtn: document.getElementById('npRepeatBtn'),
    npAddToPlaylistBtn: document.getElementById('npAddToPlaylistBtn'),
    npAddToQueueBtn: document.getElementById('npAddToQueueBtn'),
    visualizerCanvas: document.getElementById('visualizerCanvas'),
    profileModalEl: document.getElementById('profileModal'),
    modalAvatar: document.getElementById('modalAvatar'),
    profileNameInput: document.getElementById('profileNameInput'),
    saveProfileBtn: document.getElementById('saveProfileBtn'),
    profileStatsGrid: document.getElementById('profileStatsGrid'),
    toastContainer: document.getElementById('toastContainer')
  };

  // Bootstrap Modal instances
  const playlistModal = new bootstrap.Modal(dom.playlistModalEl);
  const addToPlaylistModal = new bootstrap.Modal(dom.addToPlaylistModalEl);
  const nowPlayingModal = new bootstrap.Modal(dom.nowPlayingModalEl);
  const profileModal = new bootstrap.Modal(dom.profileModalEl);

  /* ------------------------------------------------------------------------
     3. UTILITY HELPERS
     ------------------------------------------------------------------------ */
  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const getSong = id => SONGS.find(s => s.id === id);
  const getArtist = id => ARTISTS.find(a => a.id === id);
  const getAlbum = id => ALBUMS.find(al => al.id === id);
  const getPlaylist = id => state.playlists.find(p => p.id === id);
  const isLiked = id => state.likedSongs.includes(id);

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function formatTotalDuration(songIds) {
    const secs = songIds.reduce((sum, id) => sum + (getSong(id)?.duration || 0), 0);
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return mins > 0 ? `${mins} min ${rem} sec` : `${rem} sec`;
  }

  function relativeTime(ts) {
    const diff = Math.max(0, Date.now() - ts);
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    if (h < 22) return 'Good evening';
    return 'Late night vibes';
  }

  function setHeroTint(tint) {
    document.documentElement.style.setProperty('--hero-tint', tint || 'rgba(29, 185, 84, 0.28)');
  }

  function showToast(message, icon = 'fa-circle-check') {
    const el = document.createElement('div');
    el.className = 'toast app-toast align-items-center border-0';
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <div class="d-flex align-items-center px-3 py-2 gap-2">
        <i class="fa-solid ${icon} text-success"></i>
        <div class="toast-body p-0 small fw-semibold">${escapeHtml(message)}</div>
        <button type="button" class="btn-close btn-close-white ms-auto" style="font-size:0.65rem" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
    dom.toastContainer.appendChild(el);
    const toast = new bootstrap.Toast(el, { delay: 2400 });
    el.addEventListener('hidden.bs.toast', () => el.remove());
    toast.show();
  }

  /* ------------------------------------------------------------------------
     4. AUDIO PLAYBACK ENGINE
     ------------------------------------------------------------------------ */
  function initAudioVisualizer() {
    if (audioCtx) return;
    // Note: createMediaElementSource can fail on file:// origins; safely fallback.
    if (window.location.protocol === 'file:') {
      visualizerUsingFallback = true;
      return;
    }
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      audioCtx = new AudioContextCtor();
      const source = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
      visualizerUsingFallback = false;
    } catch {
      visualizerUsingFallback = true;
    }
  }

  function loadSong(songId, autoPlay = false, contextQueue = null) {
    const song = getSong(songId);
    if (!song) return;

    if (Array.isArray(contextQueue) && contextQueue.length) {
      playbackQueue = [...contextQueue];
    } else if (!playbackQueue.includes(songId)) {
      playbackQueue.unshift(songId);
    }

    const isSame = state.currentSongId === songId && audio.src && audio.src.includes(song.audio);
    state.currentSongId = songId;
    saveState();

    if (!isSame) {
      audio.src = song.audio;
      audio.load();
      resetProgressUI();
    }

    updatePlayerMetaUI();
    syncPlayingHighlights();
    renderQueuePanel();

    if (autoPlay) {
      playAudio();
    }
  }

  function playAudio() {
    initAudioVisualizer();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          isPlaying = true;
          recordRecentlyPlayed(state.currentSongId);
          updatePlayButtonsUI();
          syncPlayingHighlights();
          renderQueuePanel();
        })
        .catch(() => {
          isPlaying = false;
          updatePlayButtonsUI();
        });
    }
  }

  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    updatePlayButtonsUI();
    syncPlayingHighlights();
  }

  function togglePlayPause(songId = null, contextQueue = null) {
    if (songId && songId !== state.currentSongId) {
      loadSong(songId, true, contextQueue);
      return;
    }
    if (songId && contextQueue) {
      playbackQueue = [...contextQueue];
    }
    if (audio.paused) {
      if (!audio.src) {
        loadSong(state.currentSongId, true);
      } else {
        playAudio();
      }
    } else {
      pauseAudio();
    }
  }

  function getNextSongId(direction = 1) {
    if (!playbackQueue.length) playbackQueue = SONGS.map(s => s.id);
    if (playbackQueue.length === 1) return playbackQueue[0];

    if (state.shuffle && direction === 1) {
      const candidates = playbackQueue.filter(id => id !== state.currentSongId);
      return candidates[Math.floor(Math.random() * candidates.length)] || playbackQueue[0];
    }

    const idx = playbackQueue.indexOf(state.currentSongId);
    const base = idx === -1 ? 0 : idx;
    const nextIdx = (base + direction + playbackQueue.length) % playbackQueue.length;
    return playbackQueue[nextIdx];
  }

  function playNext(autoFromEnded = false) {
    if (autoFromEnded && state.repeatMode === 'one') {
      audio.currentTime = 0;
      playAudio();
      return;
    }
    if (autoFromEnded && state.repeatMode === 'off') {
      const idx = playbackQueue.indexOf(state.currentSongId);
      if (idx === playbackQueue.length - 1 && !state.shuffle) {
        pauseAudio();
        audio.currentTime = 0;
        updateProgressUI();
        return;
      }
    }
    loadSong(getNextSongId(1), true);
  }

  function playPrevious() {
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      updateProgressUI();
      return;
    }
    loadSong(getNextSongId(-1), true);
  }

  function recordRecentlyPlayed(songId) {
    if (!songId) return;
    state.recentlyPlayed = state.recentlyPlayed.filter(item => item.id !== songId);
    state.recentlyPlayed.unshift({ id: songId, playedAt: Date.now() });
    if (state.recentlyPlayed.length > 24) {
      state.recentlyPlayed = state.recentlyPlayed.slice(0, 24);
    }
    saveState();
    // Refresh recent view gently if currently open
    if (currentRoute.name === 'recent') {
      renderCurrentView(false);
    }
  }

  function setVolume(val) {
    const v = Math.max(0, Math.min(1, Number(val)));
    state.volume = v;
    if (v > 0) {
      state.isMuted = false;
      lastVolumeBeforeMute = v;
    } else {
      state.isMuted = true;
    }
    audio.volume = state.isMuted ? 0 : state.volume;
    updateVolumeUI();
    saveState();
  }

  function toggleMute() {
    if (state.isMuted || state.volume === 0) {
      state.isMuted = false;
      if (state.volume === 0) state.volume = lastVolumeBeforeMute || 0.78;
    } else {
      lastVolumeBeforeMute = state.volume;
      state.isMuted = true;
    }
    audio.volume = state.isMuted ? 0 : state.volume;
    updateVolumeUI();
    saveState();
  }

  function toggleShuffle() {
    state.shuffle = !state.shuffle;
    updateModeButtonsUI();
    saveState();
    showToast(state.shuffle ? 'Shuffle enabled' : 'Shuffle disabled', 'fa-shuffle');
  }

  function cycleRepeatMode() {
    const order = ['off', 'all', 'one'];
    state.repeatMode = order[(order.indexOf(state.repeatMode) + 1) % order.length];
    updateModeButtonsUI();
    saveState();
    const label = state.repeatMode === 'one' ? 'Repeat: One song' : state.repeatMode === 'all' ? 'Repeat: All songs' : 'Repeat: Off';
    showToast(label, 'fa-repeat');
  }

  function toggleLike(songId) {
    const song = getSong(songId);
    if (!song) return;
    if (isLiked(songId)) {
      state.likedSongs = state.likedSongs.filter(id => id !== songId);
      showToast(`Removed "${song.title}" from Liked Songs`, 'fa-heart-crack');
    } else {
      state.likedSongs.unshift(songId);
      showToast(`Saved "${song.title}" to Liked Songs`, 'fa-heart');
    }
    saveState();
    updateSidebarMeta();
    updatePlayerMetaUI();
    refreshLikeButtons(songId);
    if (currentRoute.name === 'liked') renderCurrentView(false);
  }

  function addToQueue(songId) {
    const song = getSong(songId);
    if (!song) return;
    playbackQueue = playbackQueue.filter(id => id !== songId);
    const curIdx = playbackQueue.indexOf(state.currentSongId);
    if (curIdx >= 0) {
      playbackQueue.splice(curIdx + 1, 0, songId);
    } else {
      playbackQueue.push(songId);
    }
    renderQueuePanel();
    showToast(`Added "${song.title}" to queue`, 'fa-list-ul');
  }

  /* ------------------------------------------------------------------------
     5. PLAYER & UI SYNCHRONIZATION
     ------------------------------------------------------------------------ */
  function resetProgressUI() {
    dom.progressBar.value = 0;
    dom.progressFill.style.width = '0%';
    dom.mobileProgressFill.style.width = '0%';
    dom.currentTime.textContent = '0:00';
    dom.npProgressBar.value = 0;
    dom.npProgressFill.style.width = '0%';
    dom.npCurrentTime.textContent = '0:00';
    const song = getSong(state.currentSongId);
    const durText = formatTime(song ? song.duration : 0);
    dom.totalDuration.textContent = durText;
    dom.npTotalDuration.textContent = durText;
  }

  function updateProgressUI() {
    if (isSeeking) return;
    const song = getSong(state.currentSongId);
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (song?.duration || 0);
    const cur = audio.currentTime || 0;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

    dom.progressBar.value = pct;
    dom.progressFill.style.width = `${pct}%`;
    dom.mobileProgressFill.style.width = `${pct}%`;
    dom.currentTime.textContent = formatTime(cur);
    dom.totalDuration.textContent = formatTime(dur);

    dom.npProgressBar.value = pct;
    dom.npProgressFill.style.width = `${pct}%`;
    dom.npCurrentTime.textContent = formatTime(cur);
    dom.npTotalDuration.textContent = formatTime(dur);
  }

  function updatePlayButtonsUI() {
    const iconHtml = isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    dom.playPauseBtn.innerHTML = iconHtml;
    dom.playPauseBtn.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
    dom.npPlayPauseBtn.innerHTML = iconHtml;
    dom.npPlayPauseBtn.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
    dom.npArtWrap.classList.toggle('playing', isPlaying);
  }

  function updateModeButtonsUI() {
    dom.shuffleBtn.classList.toggle('active', state.shuffle);
    dom.shuffleBtn.setAttribute('aria-pressed', String(state.shuffle));
    dom.npShuffleBtn.classList.toggle('active', state.shuffle);

    const repeatActive = state.repeatMode !== 'off';
    const isOne = state.repeatMode === 'one';
    dom.repeatBtn.classList.toggle('active', repeatActive);
    dom.repeatBtn.classList.toggle('repeat-one', isOne);
    dom.repeatBtn.title = `Repeat: ${state.repeatMode === 'one' ? 'One' : state.repeatMode === 'all' ? 'All' : 'Off'}`;
    dom.npRepeatBtn.classList.toggle('active', repeatActive);
  }

  function updateVolumeUI() {
    const effective = state.isMuted ? 0 : state.volume;
    dom.volumeSlider.value = effective;
    dom.volumeFill.style.width = `${effective * 100}%`;
    let icon = 'fa-volume-high';
    if (effective === 0) icon = 'fa-volume-xmark';
    else if (effective < 0.5) icon = 'fa-volume-low';
    dom.muteBtn.innerHTML = `<i class="fa-solid ${icon}"></i>`;
    dom.muteBtn.setAttribute('aria-label', effective === 0 ? 'Unmute audio' : 'Mute audio');
  }

  function updatePlayerMetaUI() {
    const song = getSong(state.currentSongId) || SONGS[0];
    const artist = getArtist(song.artistId);
    const album = getAlbum(song.albumId);
    const liked = isLiked(song.id);

    dom.playerArtwork.src = song.cover;
    dom.playerArtwork.alt = `${song.title} artwork`;
    dom.playerTitle.textContent = song.title;
    dom.playerArtist.textContent = artist ? artist.name : 'Unknown Artist';
    dom.playerLikeBtn.classList.toggle('liked', liked);
    dom.playerLikeBtn.innerHTML = `<i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i>`;

    // Expanded Now Playing Modal
    dom.npArtwork.src = song.cover;
    dom.npBgBlur.style.backgroundImage = `url('${song.cover}')`;
    dom.npGenre.textContent = song.genre;
    dom.npTitle.textContent = song.title;
    dom.npArtist.textContent = `${artist ? artist.name : ''} • ${album ? album.title : ''}`;
    dom.npLikeBtn.classList.toggle('liked', liked);
    dom.npLikeBtn.innerHTML = `<i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i>`;
  }

  function refreshLikeButtons(songId) {
    const liked = isLiked(songId);
    document.querySelectorAll(`[data-like-song="${songId}"]`).forEach(btn => {
      btn.classList.toggle('liked', liked);
      btn.innerHTML = `<i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i>`;
    });
  }

  function syncPlayingHighlights() {
    document.querySelectorAll('[data-song-card]').forEach(card => {
      const id = card.getAttribute('data-song-card');
      const active = id === state.currentSongId;
      card.classList.toggle('is-playing', active);
      const fab = card.querySelector('.card-play-btn, .quick-play-fab');
      if (fab) {
        fab.innerHTML = `<i class="fa-solid fa-${active && isPlaying ? 'pause' : 'play'}"></i>`;
      }
    });

    document.querySelectorAll('.track-row[data-song-id]').forEach(row => {
      const id = row.getAttribute('data-song-id');
      const active = id === state.currentSongId;
      row.classList.toggle('is-playing', active);
      const indexCell = row.querySelector('.track-idx-cell');
      if (indexCell) {
        const num = row.getAttribute('data-row-num');
        indexCell.innerHTML = active
          ? `<span class="eq-bars ${isPlaying ? '' : 'paused'}"><span></span><span></span><span></span></span><i class="fa-solid fa-${isPlaying ? 'pause' : 'play'} track-row-play-icon"></i>`
          : `<span class="track-idx">${num}</span><i class="fa-solid fa-play track-row-play-icon"></i>`;
      }
    });
  }

  function updateUserUI() {
    const name = state.userName.trim() || 'Music Lover';
    const initial = name.charAt(0).toUpperCase();
    dom.topbarAvatar.textContent = initial;
    dom.topbarUserName.textContent = name;
    dom.modalAvatar.textContent = initial;
  }

  function updateSidebarMeta() {
    dom.sidebarLikedCount.textContent = state.likedSongs.length;
    dom.sidebarPlaylistList.innerHTML = state.playlists
      .map(pl => {
        const isActive = currentRoute.name === 'playlist' && currentRoute.param === pl.id;
        return `
          <button type="button" class="sidebar-pl-item ${isActive ? 'active' : ''}" data-open-playlist="${escapeHtml(pl.id)}">
            ${pl.cover
              ? `<img src="${escapeHtml(pl.cover)}" alt="" class="sidebar-pl-thumb" loading="lazy" />`
              : `<span class="sidebar-pl-thumb"><i class="fa-solid fa-music text-secondary"></i></span>`}
            <span class="sidebar-pl-info">
              <span class="sidebar-pl-name">${escapeHtml(pl.name)}</span>
              <span class="sidebar-pl-meta">${pl.isCustom ? 'Playlist' : 'Curated'} • ${pl.songs.length} song${pl.songs.length === 1 ? '' : 's'}</span>
            </span>
          </button>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     6. NAVIGATION & ROUTER
     ------------------------------------------------------------------------ */
  function navigate(name, param = null, pushHistory = true) {
    currentRoute = { name, param };
    if (pushHistory) {
      routeHistory = routeHistory.slice(0, historyIndex + 1);
      routeHistory.push({ name, param });
      historyIndex = routeHistory.length - 1;
    }
    updateHistoryButtons();
    updateActiveNavLinks();
    closeMobileSidebar();
    renderCurrentView(true);
    dom.mainContent.scrollTop = 0;
  }

  function updateHistoryButtons() {
    dom.navBackBtn.disabled = historyIndex <= 0;
    dom.navForwardBtn.disabled = historyIndex >= routeHistory.length - 1;
  }

  function updateActiveNavLinks() {
    document.querySelectorAll('[data-nav]').forEach(btn => {
      const target = btn.getAttribute('data-nav');
      btn.classList.toggle('active', target === currentRoute.name);
    });
    updateSidebarMeta();
  }

  function closeMobileSidebar() {
    dom.sidebar.classList.remove('mobile-open');
    dom.sidebarBackdrop.classList.remove('show');
  }

  function toggleMobileSidebar() {
    const open = dom.sidebar.classList.toggle('mobile-open');
    dom.sidebarBackdrop.classList.toggle('show', open);
  }

  function toggleQueuePanel(force) {
    const open = typeof force === 'boolean' ? force : !dom.queuePanel.classList.contains('open');
    dom.queuePanel.classList.toggle('open', open);
    dom.queuePanel.setAttribute('aria-hidden', String(!open));
    dom.queueToggleBtn.classList.toggle('active', open);
    dom.queueToggleBtn.setAttribute('aria-pressed', String(open));
    if (open) renderQueuePanel();
  }

  /* ------------------------------------------------------------------------
     7. REUSABLE COMPONENT RENDERERS
     ------------------------------------------------------------------------ */
  function renderSongCard(song, contextQueue = null) {
    const artist = getArtist(song.artistId);
    const active = song.id === state.currentSongId;
    const liked = isLiked(song.id);
    const ctxAttr = contextQueue ? escapeHtml(contextQueue.join(',')) : '';
    return `
      <article class="media-card ${active ? 'is-playing' : ''}" data-song-card="${song.id}" data-tint="${escapeHtml(song.tint)}" data-context="${ctxAttr}">
        <div class="media-art-wrap">
          <img src="${escapeHtml(song.cover)}" alt="${escapeHtml(song.title)}" class="media-art" loading="lazy" />
          <button type="button" class="card-like-chip ${liked ? 'liked' : ''}" data-like-song="${song.id}" aria-label="Like ${escapeHtml(song.title)}">
            <i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <button type="button" class="card-play-btn" data-play-song="${song.id}" data-context="${ctxAttr}" aria-label="Play ${escapeHtml(song.title)}">
            <i class="fa-solid fa-${active && isPlaying ? 'pause' : 'play'}"></i>
          </button>
        </div>
        <h3 class="media-title">${escapeHtml(song.title)}</h3>
        <p class="media-subtitle">${escapeHtml(artist ? artist.name : '')} • ${escapeHtml(song.genre)}</p>
      </article>
    `;
  }

  function renderAlbumCard(album) {
    const artist = getArtist(album.artistId);
    return `
      <article class="media-card" data-open-album="${album.id}" data-tint="${escapeHtml(album.tint)}">
        <div class="media-art-wrap">
          <img src="${escapeHtml(album.cover)}" alt="${escapeHtml(album.title)}" class="media-art" loading="lazy" />
          <button type="button" class="card-play-btn" data-play-album="${album.id}" aria-label="Play album ${escapeHtml(album.title)}">
            <i class="fa-solid fa-play"></i>
          </button>
        </div>
        <h3 class="media-title">${escapeHtml(album.title)}</h3>
        <p class="media-subtitle">${album.year} • ${escapeHtml(artist ? artist.name : '')}</p>
      </article>
    `;
  }

  function renderArtistCard(artist) {
    return `
      <article class="media-card text-center" data-open-artist="${artist.id}" data-tint="${escapeHtml(artist.tint)}">
        <div class="media-art-wrap is-artist">
          <img src="${escapeHtml(artist.image)}" alt="${escapeHtml(artist.name)}" class="media-art" loading="lazy" />
          <button type="button" class="card-play-btn" data-play-artist="${artist.id}" aria-label="Play ${escapeHtml(artist.name)}">
            <i class="fa-solid fa-play"></i>
          </button>
        </div>
        <h3 class="media-title">${escapeHtml(artist.name)}</h3>
        <p class="media-subtitle justify-content-center d-flex align-items-center gap-1">
          <span>Artist</span>
          <i class="fa-solid fa-circle-check verified-icon" title="Verified Artist"></i>
        </p>
      </article>
    `;
  }

  function renderPlaylistCard(pl) {
    return `
      <article class="media-card" data-open-playlist="${escapeHtml(pl.id)}" data-tint="${escapeHtml(pl.tint || 'rgba(29,185,84,0.3)')}">
        <div class="media-art-wrap">
          ${pl.cover
            ? `<img src="${escapeHtml(pl.cover)}" alt="${escapeHtml(pl.name)}" class="media-art" loading="lazy" />`
            : `<div class="media-art-gradient" style="background:linear-gradient(135deg,#1db954,#0d4731)"><i class="fa-solid fa-music"></i></div>`}
          <button type="button" class="card-play-btn" data-play-playlist="${escapeHtml(pl.id)}" aria-label="Play ${escapeHtml(pl.name)}">
            <i class="fa-solid fa-play"></i>
          </button>
        </div>
        <h3 class="media-title">${escapeHtml(pl.name)}</h3>
        <p class="media-subtitle">${escapeHtml(pl.description || `${pl.songs.length} tracks`)}</p>
      </article>
    `;
  }

  function renderTrackTable(songIds, options = {}) {
    const {
      showAlbum = true,
      removeFromPlaylistId = null,
      timestamps = null
    } = options;
    const contextAttr = escapeHtml(songIds.join(','));

    if (!songIds.length) {
      return '';
    }

    const rows = songIds
      .map((id, i) => {
        const song = getSong(id);
        if (!song) return '';
        const artist = getArtist(song.artistId);
        const album = getAlbum(song.albumId);
        const active = song.id === state.currentSongId;
        const liked = isLiked(song.id);
        const metaRight = timestamps && timestamps[id] ? relativeTime(timestamps[id]) : null;
        return `
          <tr class="track-row ${active ? 'is-playing' : ''}" data-song-id="${song.id}" data-row-num="${i + 1}" data-context="${contextAttr}">
            <td class="track-idx-cell">
              ${active
                ? `<span class="eq-bars ${isPlaying ? '' : 'paused'}"><span></span><span></span><span></span></span><i class="fa-solid fa-${isPlaying ? 'pause' : 'play'} track-row-play-icon"></i>`
                : `<span class="track-idx">${i + 1}</span><i class="fa-solid fa-play track-row-play-icon"></i>`}
            </td>
            <td>
              <div class="track-main-cell">
                <img src="${escapeHtml(song.cover)}" alt="" class="track-thumb" loading="lazy" />
                <div class="track-meta">
                  <span class="track-title-text">${escapeHtml(song.title)}</span>
                  <button type="button" class="track-artist-link" data-open-artist="${song.artistId}">${escapeHtml(artist ? artist.name : '')}</button>
                </div>
              </div>
            </td>
            ${showAlbum ? `<td class="track-album-col">${escapeHtml(album ? album.title : song.genre)}</td>` : ''}
            <td class="track-time-col text-end">
              <div class="track-actions-cell">
                ${metaRight ? `<span class="text-muted small d-none d-md-inline me-2">${metaRight}</span>` : ''}
                <button type="button" class="row-action-btn ${liked ? 'liked' : ''}" data-like-song="${song.id}" title="Like song" aria-label="Like ${escapeHtml(song.title)}">
                  <i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <button type="button" class="row-action-btn" data-open-add-song="${song.id}" title="Add to playlist" aria-label="Add ${escapeHtml(song.title)} to playlist">
                  <i class="fa-solid fa-plus"></i>
                </button>
                <button type="button" class="row-action-btn d-none d-sm-inline-flex" data-queue-song="${song.id}" title="Add to queue" aria-label="Queue ${escapeHtml(song.title)}">
                  <i class="fa-solid fa-list-ul"></i>
                </button>
                ${removeFromPlaylistId
                  ? `<button type="button" class="row-action-btn text-danger" data-remove-from-playlist="${escapeHtml(removeFromPlaylistId)}" data-song-remove="${song.id}" title="Remove from playlist" aria-label="Remove song"><i class="fa-regular fa-trash-can"></i></button>`
                  : ''}
                <span class="ms-2" style="min-width:34px;text-align:right">${formatTime(song.duration)}</span>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="track-table-wrap">
        <table class="track-table">
          <thead>
            <tr>
              <th style="width:46px;text-align:center">#</th>
              <th>Title</th>
              ${showAlbum ? '<th class="col-album">Album</th>' : ''}
              <th class="text-end"><i class="fa-regular fa-clock me-1"></i></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     8. VIEW RENDERERS
     ------------------------------------------------------------------------ */
  function renderCurrentView(animate = true) {
    let html = '';
    switch (currentRoute.name) {
      case 'home':
        html = buildHomeView();
        setHeroTint('rgba(29, 185, 84, 0.28)');
        break;
      case 'search':
        html = buildSearchView();
        setHeroTint('rgba(64, 92, 224, 0.26)');
        break;
      case 'library':
        html = buildLibraryView();
        setHeroTint('rgba(29, 185, 84, 0.22)');
        break;
      case 'liked':
        html = buildLikedView();
        setHeroTint('rgba(92, 56, 228, 0.42)');
        break;
      case 'recent':
        html = buildRecentView();
        setHeroTint('rgba(16, 148, 102, 0.38)');
        break;
      case 'playlist':
        html = buildPlaylistDetailView(currentRoute.param);
        break;
      case 'album':
        html = buildAlbumDetailView(currentRoute.param);
        break;
      case 'artist':
        html = buildArtistDetailView(currentRoute.param);
        break;
      default:
        html = buildHomeView();
    }

    dom.viewContainer.classList.remove('view-enter');
    dom.viewContainer.innerHTML = html;
    if (animate) {
      // Force reflow for crisp transition replay
      void dom.viewContainer.offsetWidth;
      dom.viewContainer.classList.add('view-enter');
    }
    syncPlayingHighlights();
    updateSidebarMeta();
  }

  function buildHomeView() {
    const firstName = (state.userName || 'there').trim().split(' ')[0];
    const recentIds = state.recentlyPlayed.map(r => r.id).filter(getSong);
    const recentSongs = (recentIds.length ? recentIds : SONGS.slice(0, 4).map(s => s.id)).slice(0, 6).map(getSong);
    const trendingIds = ['emerald-pulse', 'midnight-neon', 'deep-static', 'velvet-rain', 'chrome-sunset', 'golden-horizon'];
    const madeForYouSongs = ['starlight-motel', 'orbital-gardens', 'paper-umbrellas', 'coastal-drift', 'blue-note-alley', 'quiet-pines'].map(getSong);

    const quickItems = [
      { type: 'liked', title: 'Liked Songs', img: null, icon: 'fa-heart', bg: 'linear-gradient(135deg,#4b23f5,#9b8cf5)', tint: 'rgba(98, 66, 240, 0.4)' },
      ...state.playlists.slice(0, 3).map(pl => ({ type: 'playlist', id: pl.id, title: pl.name, img: pl.cover, tint: pl.tint })),
      { type: 'album', id: 'after-hours-echo', title: 'After Hours Echo', img: 'assets/images/album-neon.jpg', tint: 'rgba(40,146,178,0.38)' },
      { type: 'album', id: 'deep-static', title: 'Deep Static', img: 'assets/images/album-house.jpg', tint: 'rgba(29,185,84,0.38)' }
    ].slice(0, 6);

    const quickHtml = quickItems
      .map(item => {
        const attr = item.type === 'liked'
          ? 'data-nav="liked"'
          : item.type === 'playlist'
            ? `data-open-playlist="${escapeHtml(item.id)}"`
            : `data-open-album="${escapeHtml(item.id)}"`;
        const playAttr = item.type === 'liked'
          ? 'data-play-liked="true"'
          : item.type === 'playlist'
            ? `data-play-playlist="${escapeHtml(item.id)}"`
            : `data-play-album="${escapeHtml(item.id)}"`;
        return `
          <div class="quick-card" ${attr} data-tint="${escapeHtml(item.tint || 'rgba(29,185,84,0.3)')}">
            ${item.img
              ? `<img src="${escapeHtml(item.img)}" alt="" class="quick-card-img" loading="lazy" />`
              : `<div class="quick-card-img" style="background:${item.bg}"><i class="fa-solid ${item.icon}"></i></div>`}
            <span class="quick-card-title">${escapeHtml(item.title)}</span>
            <button type="button" class="quick-play-fab" ${playAttr} aria-label="Play ${escapeHtml(item.title)}">
              <i class="fa-solid fa-play"></i>
            </button>
          </div>
        `;
      })
      .join('');

    const showMusic = homeFilter === 'all' || homeFilter === 'music';
    const showAlbums = homeFilter === 'all' || homeFilter === 'albums';
    const showPlaylists = homeFilter === 'all' || homeFilter === 'playlists';

    return `
      <div class="welcome-header">
        <div>
          <h1 class="welcome-title">${getGreeting()}, ${escapeHtml(firstName)}</h1>
          <p class="welcome-subtitle">Handpicked tracks, fresh releases, and your personal soundscape.</p>
        </div>
        <button type="button" class="btn-pill btn-pill-primary" data-play-song="emerald-pulse" data-context="${SONGS.map(s => s.id).join(',')}">
          <i class="fa-solid fa-play me-2"></i>Play Top Mix
        </button>
      </div>

      <div class="filter-chips" role="group" aria-label="Home content filter">
        ${['all', 'music', 'albums', 'playlists'].map(f => `
          <button type="button" class="filter-chip ${homeFilter === f ? 'active' : ''}" data-home-filter="${f}">
            ${f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        `).join('')}
      </div>

      <section class="quick-grid" aria-label="Quick access">${quickHtml}</section>

      ${showMusic ? `
        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">Recently Played</h2>
            <button type="button" class="section-link" data-nav="recent">Show all</button>
          </div>
          <div class="media-grid">
            ${recentSongs.slice(0, 6).map(s => renderSongCard(s, recentSongs.map(x => x.id))).join('')}
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">Made For You</h2>
            <button type="button" class="section-link" data-nav="library">Open library</button>
          </div>
          <div class="media-grid">
            ${madeForYouSongs.map(s => renderSongCard(s, madeForYouSongs.map(x => x.id))).join('')}
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">Trending Songs</h2>
            <span class="text-secondary small fw-semibold">${trendingIds.length} hot tracks</span>
          </div>
          ${renderTrackTable(trendingIds)}
        </section>
      ` : ''}

      ${homeFilter === 'all' ? `
        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">Popular Artists</h2>
            <button type="button" class="section-link" data-nav="library" data-lib-jump="artists">Show all</button>
          </div>
          <div class="media-grid">
            ${ARTISTS.map(renderArtistCard).join('')}
          </div>
        </section>
      ` : ''}

      ${showAlbums ? `
        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">Featured Albums</h2>
            <button type="button" class="section-link" data-nav="library" data-lib-jump="albums">Show all</button>
          </div>
          <div class="media-grid">
            ${ALBUMS.map(renderAlbumCard).join('')}
          </div>
        </section>
      ` : ''}

      ${showPlaylists ? `
        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">Recommended Playlists</h2>
            <button type="button" class="section-link" data-action="open-create-playlist">+ Create new</button>
          </div>
          <div class="media-grid">
            ${state.playlists.map(renderPlaylistCard).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  function buildSearchView() {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      return `
        <div class="welcome-header">
          <div>
            <h1 class="welcome-title">Search</h1>
            <p class="welcome-subtitle">Explore songs, artists, albums, or filter by mood and genre.</p>
          </div>
        </div>
        <section class="section-block">
          <h2 class="section-title mb-3">Browse All</h2>
          <div class="genre-grid">
            ${GENRE_TILES.map(g => `
              <button type="button" class="genre-tile" style="background:${g.bg}" data-genre-search="${escapeHtml(g.query)}">
                <span class="genre-tile-title">${escapeHtml(g.label)}</span>
                <img src="${escapeHtml(g.cover)}" alt="" class="genre-tile-img" loading="lazy" />
              </button>
            `).join('')}
          </div>
        </section>
        <section class="section-block">
          <h2 class="section-title mb-3">Popular Right Now</h2>
          <div class="media-grid">
            ${SONGS.slice(0, 6).map(s => renderSongCard(s, SONGS.map(x => x.id))).join('')}
          </div>
        </section>
      `;
    }

    const matchedSongs = SONGS.filter(s => {
      const artist = getArtist(s.artistId)?.name.toLowerCase() || '';
      const album = getAlbum(s.albumId)?.title.toLowerCase() || '';
      return s.title.toLowerCase().includes(q) || artist.includes(q) || album.includes(q) || s.genre.toLowerCase().includes(q);
    });
    const matchedArtists = ARTISTS.filter(a => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q));
    const matchedAlbums = ALBUMS.filter(al => {
      const artist = getArtist(al.artistId)?.name.toLowerCase() || '';
      return al.title.toLowerCase().includes(q) || artist.includes(q) || al.genre.toLowerCase().includes(q);
    });
    const matchedPlaylists = state.playlists.filter(pl =>
      pl.name.toLowerCase().includes(q) || (pl.description || '').toLowerCase().includes(q)
    );

    const totalMatches = matchedSongs.length + matchedArtists.length + matchedAlbums.length + matchedPlaylists.length;

    if (totalMatches === 0) {
      return `
        <div class="empty-state mt-4">
          <div class="empty-state-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
          <h2 class="h4 fw-bold text-white mb-2">No results found for "${escapeHtml(searchQuery)}"</h2>
          <p class="text-secondary mb-4">Try checking your spelling or searching for another song, artist, album, or genre.</p>
          <button type="button" class="btn-pill btn-pill-primary" id="clearSearchEmptyBtn">Reset Search</button>
        </div>
      `;
    }

    return `
      <div class="welcome-header">
        <div>
          <h1 class="welcome-title">Results for "${escapeHtml(searchQuery)}"</h1>
          <p class="welcome-subtitle">${totalMatches} match${totalMatches === 1 ? '' : 'es'} across Sonora</p>
        </div>
      </div>

      ${matchedSongs.length ? `
        <section class="section-block">
          <h2 class="section-title mb-3">Songs</h2>
          ${renderTrackTable(matchedSongs.map(s => s.id))}
        </section>
      ` : ''}

      ${matchedArtists.length ? `
        <section class="section-block">
          <h2 class="section-title mb-3">Artists</h2>
          <div class="media-grid">${matchedArtists.map(renderArtistCard).join('')}</div>
        </section>
      ` : ''}

      ${matchedAlbums.length ? `
        <section class="section-block">
          <h2 class="section-title mb-3">Albums</h2>
          <div class="media-grid">${matchedAlbums.map(renderAlbumCard).join('')}</div>
        </section>
      ` : ''}

      ${matchedPlaylists.length ? `
        <section class="section-block">
          <h2 class="section-title mb-3">Playlists</h2>
          <div class="media-grid">${matchedPlaylists.map(renderPlaylistCard).join('')}</div>
        </section>
      ` : ''}
    `;
  }

  function buildLibraryView() {
    const pills = [
      { id: 'all', label: 'All' },
      { id: 'playlists', label: 'Playlists' },
      { id: 'albums', label: 'Albums' },
      { id: 'artists', label: 'Artists' }
    ];

    const showPlaylists = libraryFilter === 'all' || libraryFilter === 'playlists';
    const showAlbums = libraryFilter === 'all' || libraryFilter === 'albums';
    const showArtists = libraryFilter === 'all' || libraryFilter === 'artists';

    return `
      <div class="welcome-header">
        <div>
          <h1 class="welcome-title">Your Library</h1>
          <p class="welcome-subtitle">${state.playlists.length} playlists • ${state.likedSongs.length} liked songs • ${state.followedArtists.length} followed artists</p>
        </div>
        <button type="button" class="btn-pill btn-pill-primary" data-action="open-create-playlist">
          <i class="fa-solid fa-plus me-2"></i>Create Playlist
        </button>
      </div>

      <div class="filter-chips">
        ${pills.map(p => `
          <button type="button" class="filter-chip ${libraryFilter === p.id ? 'active' : ''}" data-library-filter="${p.id}">
            ${p.label}
          </button>
        `).join('')}
      </div>

      <section class="section-block">
        <div class="media-grid">
          ${showPlaylists ? `
            <article class="media-card" data-nav="liked" data-tint="rgba(98,66,240,0.42)">
              <div class="media-art-wrap">
                <div class="media-art-gradient" style="background:linear-gradient(135deg,#4b23f5 0%,#8f7ff5 65%,#b9f7dc 100%)">
                  <i class="fa-solid fa-heart"></i>
                </div>
                <button type="button" class="card-play-btn" data-play-liked="true" aria-label="Play Liked Songs">
                  <i class="fa-solid fa-play"></i>
                </button>
              </div>
              <h3 class="media-title">Liked Songs</h3>
              <p class="media-subtitle">${state.likedSongs.length} saved track${state.likedSongs.length === 1 ? '' : 's'}</p>
            </article>
            ${state.playlists.map(renderPlaylistCard).join('')}
          ` : ''}
          ${showAlbums ? ALBUMS.map(renderAlbumCard).join('') : ''}
          ${showArtists ? ARTISTS.map(renderArtistCard).join('') : ''}
        </div>
      </section>
    `;
  }

  function buildLikedView() {
    const validIds = state.likedSongs.filter(getSong);
    return `
      <div class="detail-hero">
        <div class="detail-cover" style="background:linear-gradient(135deg,#4b23f5 0%,#8f7ff5 65%,#c1f7de 100%)">
          <i class="fa-solid fa-heart"></i>
        </div>
        <div class="detail-info">
          <div class="detail-kicker">Collection</div>
          <h1 class="detail-title">Liked Songs</h1>
          <div class="detail-stats">
            <span class="fw-bold text-white">${escapeHtml(state.userName)}</span>
            <span>• ${validIds.length} song${validIds.length === 1 ? '' : 's'}</span>
            ${validIds.length ? `<span>• ${formatTotalDuration(validIds)}</span>` : ''}
          </div>
        </div>
      </div>

      ${validIds.length ? `
        <div class="detail-actions">
          <button type="button" class="hero-play-btn" data-play-liked="true" aria-label="Play Liked Songs">
            <i class="fa-solid fa-play"></i>
          </button>
          <button type="button" class="btn-pill btn-pill-subtle" data-shuffle-list="${escapeHtml(validIds.join(','))}">
            <i class="fa-solid fa-shuffle me-2"></i>Shuffle Play
          </button>
        </div>
        ${renderTrackTable(validIds)}
      ` : `
        <div class="empty-state">
          <div class="empty-state-icon"><i class="fa-regular fa-heart"></i></div>
          <h2 class="h4 fw-bold text-white mb-2">Songs you like will appear here</h2>
          <p class="text-secondary mb-4">Save songs by tapping the heart icon anywhere in Sonora.</p>
          <button type="button" class="btn-pill btn-pill-primary" data-nav="search">Find Songs</button>
        </div>
      `}
    `;
  }

  function buildRecentView() {
    const entries = state.recentlyPlayed.filter(item => getSong(item.id));
    const ids = entries.map(e => e.id);
    const tsMap = {};
    entries.forEach(e => { tsMap[e.id] = e.playedAt; });

    return `
      <div class="detail-hero">
        <div class="detail-cover" style="background:linear-gradient(135deg,#0d5c3b 0%,#1db954 100%)">
          <i class="fa-solid fa-clock-rotate-left"></i>
        </div>
        <div class="detail-info">
          <div class="detail-kicker">History</div>
          <h1 class="detail-title">Recently Played</h1>
          <div class="detail-stats">
            <span>${ids.length} track${ids.length === 1 ? '' : 's'} in your listening history</span>
          </div>
        </div>
      </div>

      ${ids.length ? `
        <div class="detail-actions">
          <button type="button" class="hero-play-btn" data-play-song="${ids[0]}" data-context="${escapeHtml(ids.join(','))}" aria-label="Play Recent History">
            <i class="fa-solid fa-play"></i>
          </button>
          <button type="button" class="btn-pill btn-pill-subtle" id="clearHistoryBtn">
            <i class="fa-regular fa-trash-can me-2"></i>Clear History
          </button>
        </div>
        ${renderTrackTable(ids, { timestamps: tsMap })}
      ` : `
        <div class="empty-state">
          <div class="empty-state-icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
          <h2 class="h4 fw-bold text-white mb-2">No listening history yet</h2>
          <p class="text-secondary mb-4">Hit play on any track to start building your timeline.</p>
          <button type="button" class="btn-pill btn-pill-primary" data-nav="home">Explore Music</button>
        </div>
      `}
    `;
  }

  function buildPlaylistDetailView(playlistId) {
    const pl = getPlaylist(playlistId);
    if (!pl) {
      return `
        <div class="empty-state mt-4">
          <div class="empty-state-icon"><i class="fa-solid fa-circle-exclamation"></i></div>
          <h2 class="h4 fw-bold text-white mb-2">Playlist not found</h2>
          <button type="button" class="btn-pill btn-pill-primary" data-nav="library">Back to Library</button>
        </div>
      `;
    }
    setHeroTint(pl.tint || 'rgba(29, 185, 84, 0.34)');
    const validIds = pl.songs.filter(getSong);

    return `
      <div class="detail-hero">
        ${pl.cover
          ? `<img src="${escapeHtml(pl.cover)}" alt="${escapeHtml(pl.name)}" class="detail-cover" />`
          : `<div class="detail-cover" style="background:linear-gradient(135deg,#1db954,#0d4731)"><i class="fa-solid fa-music"></i></div>`}
        <div class="detail-info">
          <div class="detail-kicker">${pl.isCustom ? 'Your Playlist' : 'Curated Playlist'}</div>
          <h1 class="detail-title">${escapeHtml(pl.name)}</h1>
          ${pl.description ? `<p class="detail-desc">${escapeHtml(pl.description)}</p>` : ''}
          <div class="detail-stats">
            <span class="fw-bold text-white">${escapeHtml(pl.isCustom ? state.userName : 'Sonora')}</span>
            <span>• ${validIds.length} song${validIds.length === 1 ? '' : 's'}</span>
            ${validIds.length ? `<span>• ${formatTotalDuration(validIds)}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="detail-actions">
        ${validIds.length ? `
          <button type="button" class="hero-play-btn" data-play-playlist="${escapeHtml(pl.id)}" aria-label="Play ${escapeHtml(pl.name)}">
            <i class="fa-solid fa-play"></i>
          </button>
          <button type="button" class="btn-pill btn-pill-subtle" data-shuffle-list="${escapeHtml(validIds.join(','))}">
            <i class="fa-solid fa-shuffle me-2"></i>Shuffle
          </button>
        ` : ''}
        <button type="button" class="btn-pill btn-pill-subtle" data-edit-playlist="${escapeHtml(pl.id)}">
          <i class="fa-regular fa-pen-to-square me-2"></i>Edit
        </button>
        ${pl.isCustom ? `
          <button type="button" class="btn-pill btn-pill-ghost text-danger" data-delete-playlist="${escapeHtml(pl.id)}">
            <i class="fa-regular fa-trash-can me-2"></i>Delete
          </button>
        ` : ''}
      </div>

      ${validIds.length
        ? renderTrackTable(validIds, { removeFromPlaylistId: pl.id })
        : `
          <div class="empty-state">
            <div class="empty-state-icon"><i class="fa-solid fa-music"></i></div>
            <h2 class="h4 fw-bold text-white mb-2">This playlist is ready for tracks</h2>
            <p class="text-secondary mb-3">Click the + icon on any song to add it here.</p>
          </div>
        `}

      <section class="section-block mt-4">
        <h3 class="h5 fw-bold mb-3">Recommended Additions</h3>
        <div class="media-grid">
          ${SONGS.filter(s => !validIds.includes(s.id)).slice(0, 4).map(s => `
            <div class="media-card" data-song-card="${s.id}">
              <div class="media-art-wrap">
                <img src="${escapeHtml(s.cover)}" alt="${escapeHtml(s.title)}" class="media-art" loading="lazy" />
                <button type="button" class="card-play-btn" data-play-song="${s.id}" aria-label="Play ${escapeHtml(s.title)}">
                  <i class="fa-solid fa-play"></i>
                </button>
              </div>
              <h4 class="media-title">${escapeHtml(s.title)}</h4>
              <p class="media-subtitle mb-2">${escapeHtml(getArtist(s.artistId)?.name || '')}</p>
              <button type="button" class="btn-pill btn-pill-subtle btn-sm-pill mt-auto" data-quick-add-pl="${escapeHtml(pl.id)}" data-song-add="${s.id}">
                <i class="fa-solid fa-plus me-1"></i>Add
              </button>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function buildAlbumDetailView(albumId) {
    const album = getAlbum(albumId);
    if (!album) return buildHomeView();
    const artist = getArtist(album.artistId);
    setHeroTint(album.tint);

    return `
      <div class="detail-hero">
        <img src="${escapeHtml(album.cover)}" alt="${escapeHtml(album.title)}" class="detail-cover" />
        <div class="detail-info">
          <div class="detail-kicker">Album • ${escapeHtml(album.genre)}</div>
          <h1 class="detail-title">${escapeHtml(album.title)}</h1>
          <div class="detail-stats">
            <button type="button" class="track-artist-link text-white fw-bold" data-open-artist="${album.artistId}">${escapeHtml(artist ? artist.name : '')}</button>
            <span>• ${album.year}</span>
            <span>• ${album.songs.length} song${album.songs.length === 1 ? '' : 's'}</span>
            <span>• ${formatTotalDuration(album.songs)}</span>
          </div>
        </div>
      </div>

      <div class="detail-actions">
        <button type="button" class="hero-play-btn" data-play-album="${album.id}" aria-label="Play album">
          <i class="fa-solid fa-play"></i>
        </button>
        <button type="button" class="btn-pill btn-pill-subtle" data-shuffle-list="${escapeHtml(album.songs.join(','))}">
          <i class="fa-solid fa-shuffle me-2"></i>Shuffle
        </button>
      </div>

      ${renderTrackTable(album.songs, { showAlbum: false })}
    `;
  }

  function buildArtistDetailView(artistId) {
    const artist = getArtist(artistId);
    if (!artist) return buildHomeView();
    setHeroTint(artist.tint);

    const artistSongs = SONGS.filter(s => s.artistId === artist.id);
    const artistAlbums = ALBUMS.filter(al => al.artistId === artist.id);
    const following = state.followedArtists.includes(artist.id);

    return `
      <div class="detail-hero">
        <img src="${escapeHtml(artist.image)}" alt="${escapeHtml(artist.name)}" class="detail-cover is-circle" />
        <div class="detail-info">
          <div class="detail-kicker d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
            <i class="fa-solid fa-circle-check verified-icon"></i> Verified Artist
          </div>
          <h1 class="detail-title">${escapeHtml(artist.name)}</h1>
          <p class="detail-desc">${escapeHtml(artist.bio)}</p>
          <div class="detail-stats">
            <span class="fw-bold text-white">${artist.monthlyListeners}</span>
            <span>monthly listeners</span>
            <span>• ${escapeHtml(artist.genre)}</span>
          </div>
        </div>
      </div>

      <div class="detail-actions">
        <button type="button" class="hero-play-btn" data-play-artist="${artist.id}" aria-label="Play ${escapeHtml(artist.name)}">
          <i class="fa-solid fa-play"></i>
        </button>
        <button type="button" class="btn-pill ${following ? 'btn-pill-primary' : 'btn-pill-subtle'}" data-toggle-follow="${artist.id}">
          ${following ? '<i class="fa-solid fa-check me-2"></i>Following' : 'Follow'}
        </button>
      </div>

      <section class="section-block">
        <h2 class="section-title mb-3">Popular Tracks</h2>
        ${renderTrackTable(artistSongs.map(s => s.id))}
      </section>

      ${artistAlbums.length ? `
        <section class="section-block">
          <h2 class="section-title mb-3">Discography</h2>
          <div class="media-grid">${artistAlbums.map(renderAlbumCard).join('')}</div>
        </section>
      ` : ''}
    `;
  }

  /* ------------------------------------------------------------------------
     9. QUEUE DRAWER RENDERER
     ------------------------------------------------------------------------ */
  function renderQueuePanel() {
    if (activeQueueTab === 'recent') {
      const items = state.recentlyPlayed.filter(e => getSong(e.id));
      dom.queueBody.innerHTML = items.length
        ? `<div class="queue-label">Recently Played</div>` + items.map(e => {
            const s = getSong(e.id);
            const a = getArtist(s.artistId);
            return `
              <div class="queue-item ${s.id === state.currentSongId ? 'is-current' : ''}" data-play-song="${s.id}">
                <img src="${escapeHtml(s.cover)}" alt="" loading="lazy" />
                <div class="queue-item-meta">
                  <span class="queue-item-title">${escapeHtml(s.title)}</span>
                  <span class="queue-item-artist">${escapeHtml(a?.name || '')} • ${relativeTime(e.playedAt)}</span>
                </div>
              </div>
            `;
          }).join('')
        : `<p class="text-secondary small text-center py-4">No recently played songs yet.</p>`;
      return;
    }

    const curSong = getSong(state.currentSongId);
    const curIdx = playbackQueue.indexOf(state.currentSongId);
    const upNextIds = curIdx >= 0
      ? playbackQueue.slice(curIdx + 1)
      : playbackQueue.filter(id => id !== state.currentSongId);

    const curHtml = curSong ? `
      <div class="queue-label">Now Playing</div>
      <div class="queue-item is-current" data-play-song="${curSong.id}">
        <img src="${escapeHtml(curSong.cover)}" alt="" />
        <div class="queue-item-meta">
          <span class="queue-item-title">${escapeHtml(curSong.title)}</span>
          <span class="queue-item-artist">${escapeHtml(getArtist(curSong.artistId)?.name || '')}</span>
        </div>
        <span class="eq-bars ${isPlaying ? '' : 'paused'}"><span></span><span></span><span></span></span>
      </div>
    ` : '';

    const nextHtml = upNextIds.length
      ? `
        <div class="d-flex align-items-center justify-content-between mt-3">
          <span class="queue-label mb-1">Next Up (${upNextIds.length})</span>
          <button type="button" class="btn-reset small text-secondary" id="clearQueueBtn">Reset</button>
        </div>
        ${upNextIds.map(id => {
          const s = getSong(id);
          if (!s) return '';
          return `
            <div class="queue-item" data-play-song="${s.id}">
              <img src="${escapeHtml(s.cover)}" alt="" loading="lazy" />
              <div class="queue-item-meta">
                <span class="queue-item-title">${escapeHtml(s.title)}</span>
                <span class="queue-item-artist">${escapeHtml(getArtist(s.artistId)?.name || '')}</span>
              </div>
              <button type="button" class="icon-btn icon-btn-sm" data-remove-queue="${s.id}" aria-label="Remove from queue">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          `;
        }).join('')}
      `
      : `<p class="text-secondary small text-center py-4">Queue ends after this track.</p>`;

    dom.queueBody.innerHTML = curHtml + nextHtml;
  }

  /* ------------------------------------------------------------------------
     10. PLAYLIST & PROFILE MODALS
     ------------------------------------------------------------------------ */
  function renderCoverPicker() {
    dom.coverPickerGrid.innerHTML = ARTWORK_OPTIONS.map(path => `
      <button type="button" class="cover-option ${selectedCoverPath === path ? 'selected' : ''}" data-pick-cover="${path}" aria-label="Select cover art">
        <img src="${path}" alt="" loading="lazy" />
      </button>
    `).join('');
    dom.playlistPreviewCover.innerHTML = `<img src="${selectedCoverPath}" alt="Playlist cover preview" />`;
  }

  function openPlaylistModal(editId = null) {
    if (editId) {
      const pl = getPlaylist(editId);
      if (!pl) return;
      dom.playlistModalLabel.textContent = 'Edit Playlist';
      dom.playlistSaveBtn.textContent = 'Save Changes';
      dom.editPlaylistId.value = pl.id;
      dom.playlistNameInput.value = pl.name;
      dom.playlistDescInput.value = pl.description || '';
      selectedCoverPath = pl.cover || ARTWORK_OPTIONS[0];
    } else {
      dom.playlistModalLabel.textContent = 'Create Playlist';
      dom.playlistSaveBtn.textContent = 'Create';
      dom.editPlaylistId.value = '';
      dom.playlistNameInput.value = '';
      dom.playlistDescInput.value = '';
      selectedCoverPath = ARTWORK_OPTIONS[Math.floor(Math.random() * ARTWORK_OPTIONS.length)];
    }
    renderCoverPicker();
    playlistModal.show();
    setTimeout(() => dom.playlistNameInput.focus(), 200);
  }

  function openAddToPlaylistModal(songId) {
    const song = getSong(songId);
    if (!song) return;
    pendingAddSongId = songId;
    dom.addToPlaylistSongMeta.textContent = `${song.title} — ${getArtist(song.artistId)?.name || ''}`;
    dom.addToPlaylistList.innerHTML = state.playlists.map(pl => {
      const has = pl.songs.includes(songId);
      return `
        <button type="button" class="add-pl-option ${has ? 'has-song' : ''}" data-toggle-song-playlist="${escapeHtml(pl.id)}">
          <img src="${escapeHtml(pl.cover || ARTWORK_OPTIONS[0])}" alt="" />
          <div class="min-w-0 flex-grow-1">
            <div class="fw-semibold small text-truncate">${escapeHtml(pl.name)}</div>
            <div class="text-secondary" style="font-size:0.72rem">${pl.songs.length} songs</div>
          </div>
          <i class="fa-solid ${has ? 'fa-circle-check text-success' : 'fa-plus text-secondary'}"></i>
        </button>
      `;
    }).join('');
    addToPlaylistModal.show();
  }

  function openProfileModal() {
    dom.profileNameInput.value = state.userName;
    const genreCounts = {};
    state.likedSongs.forEach(id => {
      const g = getSong(id)?.genre;
      if (g) genreCounts[g] = (genreCounts[g] || 0) + 1;
    });
    const topGenre = Object.entries(genreCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Synthwave';

    dom.profileStatsGrid.innerHTML = `
      <div class="col-6 col-sm-3"><div class="profile-stat-card"><div class="profile-stat-value">${state.likedSongs.length}</div><div class="profile-stat-label">Liked Songs</div></div></div>
      <div class="col-6 col-sm-3"><div class="profile-stat-card"><div class="profile-stat-value">${state.playlists.length}</div><div class="profile-stat-label">Playlists</div></div></div>
      <div class="col-6 col-sm-3"><div class="profile-stat-card"><div class="profile-stat-value">${state.recentlyPlayed.length}</div><div class="profile-stat-label">Played</div></div></div>
      <div class="col-6 col-sm-3"><div class="profile-stat-card"><div class="profile-stat-value" style="font-size:1rem;padding-top:6px">${escapeHtml(topGenre)}</div><div class="profile-stat-label">Top Genre</div></div></div>
    `;
    profileModal.show();
  }

  /* ------------------------------------------------------------------------
     11. VISUALIZER LOOP (Inside Expanded Now Playing Modal)
     ------------------------------------------------------------------------ */
  let vizPhase = 0;
  function startVisualizer() {
    const canvas = dom.visualizerCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const barCount = 34;

    const draw = () => {
      visualizerRaf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gap = 4;
      const barW = (canvas.width - gap * (barCount - 1)) / barCount;
      const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
      grad.addColorStop(0, '#0f7a38');
      grad.addColorStop(0.6, '#1db954');
      grad.addColorStop(1, '#7cf7a6');
      ctx.fillStyle = grad;

      if (!visualizerUsingFallback && analyser && freqData && isPlaying) {
        analyser.getByteFrequencyData(freqData);
      }
      vizPhase += isPlaying ? 0.14 : 0.02;

      for (let i = 0; i < barCount; i++) {
        let ratio = 0.08;
        if (isPlaying) {
          if (!visualizerUsingFallback && freqData) {
            const idx = Math.min(freqData.length - 1, Math.floor((i / barCount) * freqData.length));
            ratio = Math.max(0.1, freqData[idx] / 255);
          } else {
            // Smooth musical wave fallback when audio source node isn't available
            const wave = Math.sin(vizPhase + i * 0.42) * 0.35 + Math.cos(vizPhase * 1.4 - i * 0.25) * 0.25 + 0.48;
            ratio = Math.max(0.12, Math.min(0.95, wave * (0.65 + 0.35 * Math.sin(i * 0.2 + vizPhase * 0.5))));
          }
        } else {
          ratio = 0.08 + 0.05 * Math.sin(vizPhase + i * 0.35);
        }

        const h = Math.max(6, ratio * (canvas.height - 6));
        const x = i * (barW + gap);
        const y = canvas.height - h;
        const r = Math.min(4, barW / 2);
        ctx.beginPath();
        ctx.roundRect(x, y, barW, h, [r, r, 0, 0]);
        ctx.fill();
      }
    };

    if (!visualizerRaf) draw();
  }

  function stopVisualizer() {
    if (visualizerRaf) {
      cancelAnimationFrame(visualizerRaf);
      visualizerRaf = null;
    }
  }

  /* ------------------------------------------------------------------------
     12. EVENT LISTENERS & DELEGATION
     ------------------------------------------------------------------------ */
  function attachEvents() {
    // Scroll frosted topbar effect
    dom.mainContent.addEventListener('scroll', () => {
      dom.topbar.classList.toggle('scrolled', dom.mainContent.scrollTop > 18);
    });

    dom.scrollTopBtn.addEventListener('click', () => {
      dom.mainContent.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Sidebar collapse (desktop)
    dom.sidebarCollapseBtn.addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      dom.appShell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
      saveState();
    });

    // Mobile sidebar drawer
    dom.mobileMenuBtn.addEventListener('click', toggleMobileSidebar);
    dom.sidebarCloseBtn.addEventListener('click', closeMobileSidebar);
    dom.sidebarBackdrop.addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarCreatePlaylistBtn').addEventListener('click', () => openPlaylistModal());

    // Queue panel
    dom.queueToggleBtn.addEventListener('click', () => toggleQueuePanel());
    dom.queueCloseBtn.addEventListener('click', () => toggleQueuePanel(false));
    document.querySelectorAll('.queue-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeQueueTab = tab.getAttribute('data-queue-tab');
        document.querySelectorAll('.queue-tab').forEach(t => {
          const isActive = t === tab;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });
        renderQueuePanel();
      });
    });

    // Back / Forward
    dom.navBackBtn.addEventListener('click', () => {
      if (historyIndex > 0) {
        historyIndex--;
        const target = routeHistory[historyIndex];
        navigate(target.name, target.param, false);
      }
    });
    dom.navForwardBtn.addEventListener('click', () => {
      if (historyIndex < routeHistory.length - 1) {
        historyIndex++;
        const target = routeHistory[historyIndex];
        navigate(target.name, target.param, false);
      }
    });

    // Global Search input
    dom.globalSearchInput.addEventListener('focus', () => {
      if (currentRoute.name !== 'search') navigate('search');
    });
    dom.globalSearchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      dom.globalSearchClear.classList.toggle('d-none', !searchQuery.length);
      if (currentRoute.name !== 'search') {
        navigate('search');
      } else {
        renderCurrentView(false);
      }
    });
    dom.globalSearchClear.addEventListener('click', () => {
      searchQuery = '';
      dom.globalSearchInput.value = '';
      dom.globalSearchClear.classList.add('d-none');
      dom.globalSearchInput.focus();
      renderCurrentView(false);
    });

    // Notifications toast
    dom.notificationsBtn.addEventListener('click', () => {
      showToast('New release: "Deep Static" by Niko Hale is trending!', 'fa-bell');
    });

    // Audio Engine events
    audio.addEventListener('timeupdate', updateProgressUI);
    audio.addEventListener('loadedmetadata', updateProgressUI);
    audio.addEventListener('ended', () => playNext(true));
    audio.addEventListener('error', () => {
      if (isPlaying) {
        showToast('Could not load audio file. Skipping track.', 'fa-triangle-exclamation');
        pauseAudio();
      }
    });

    // Player controls
    dom.playPauseBtn.addEventListener('click', () => togglePlayPause());
    dom.npPlayPauseBtn.addEventListener('click', () => togglePlayPause());
    dom.nextBtn.addEventListener('click', () => playNext(false));
    dom.npNextBtn.addEventListener('click', () => playNext(false));
    dom.prevBtn.addEventListener('click', playPrevious);
    dom.npPrevBtn.addEventListener('click', playPrevious);
    dom.shuffleBtn.addEventListener('click', toggleShuffle);
    dom.npShuffleBtn.addEventListener('click', toggleShuffle);
    dom.repeatBtn.addEventListener('click', cycleRepeatMode);
    dom.npRepeatBtn.addEventListener('click', cycleRepeatMode);
    dom.muteBtn.addEventListener('click', toggleMute);
    dom.volumeSlider.addEventListener('input', e => setVolume(e.target.value));

    dom.playerLikeBtn.addEventListener('click', () => toggleLike(state.currentSongId));
    dom.npLikeBtn.addEventListener('click', () => toggleLike(state.currentSongId));
    dom.playerAddBtn.addEventListener('click', () => openAddToPlaylistModal(state.currentSongId));
    dom.npAddToPlaylistBtn.addEventListener('click', () => openAddToPlaylistModal(state.currentSongId));
    dom.npAddToQueueBtn.addEventListener('click', () => addToQueue(state.currentSongId));

    dom.playerTitle.addEventListener('click', () => nowPlayingModal.show());
    dom.openNowPlayingBtn.addEventListener('click', () => nowPlayingModal.show());
    dom.expandedViewBtn.addEventListener('click', () => nowPlayingModal.show());
    dom.playerArtist.addEventListener('click', () => {
      const song = getSong(state.currentSongId);
      if (song) navigate('artist', song.artistId);
    });

    // Now Playing Modal visualizer lifecycle
    dom.nowPlayingModalEl.addEventListener('shown.bs.modal', startVisualizer);
    dom.nowPlayingModalEl.addEventListener('hidden.bs.modal', stopVisualizer);

    // Seekable progress bars (both desktop bar and modal bar)
    const bindSeekBar = (inputEl, fillEl) => {
      inputEl.addEventListener('input', e => {
        isSeeking = true;
        const pct = Number(e.target.value);
        fillEl.style.width = `${pct}%`;
        const song = getSong(state.currentSongId);
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (song?.duration || 0);
        const preview = formatTime((pct / 100) * dur);
        dom.currentTime.textContent = preview;
        dom.npCurrentTime.textContent = preview;
      });
      inputEl.addEventListener('change', e => {
        const song = getSong(state.currentSongId);
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (song?.duration || 0);
        if (dur > 0) {
          audio.currentTime = (Number(e.target.value) / 100) * dur;
        }
        isSeeking = false;
        updateProgressUI();
      });
    };
    bindSeekBar(dom.progressBar, dom.progressFill);
    bindSeekBar(dom.npProgressBar, dom.npProgressFill);

    // Playlist Create/Edit form submission
    dom.playlistForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = dom.playlistNameInput.value.trim();
      if (!name) return;
      const desc = dom.playlistDescInput.value.trim();
      const editId = dom.editPlaylistId.value;

      if (editId) {
        const pl = getPlaylist(editId);
        if (pl) {
          pl.name = name;
          pl.description = desc;
          pl.cover = selectedCoverPath;
          saveState();
          updateSidebarMeta();
          renderCurrentView(false);
          showToast(`Updated "${name}"`, 'fa-pen');
        }
      } else {
        const newPl = {
          id: `pl-user-${Date.now()}`,
          name,
          description: desc || 'Custom playlist created on Sonora.',
          cover: selectedCoverPath,
          tint: 'rgba(29, 185, 84, 0.34)',
          songs: pendingAddSongId ? [pendingAddSongId] : [],
          isCustom: true
        };
        pendingAddSongId = null;
        state.playlists.unshift(newPl);
        saveState();
        updateSidebarMeta();
        showToast(`Created playlist "${name}"`, 'fa-circle-check');
        navigate('playlist', newPl.id);
      }
      playlistModal.hide();
    });

    dom.quickNewPlaylistFromSongBtn.addEventListener('click', () => {
      addToPlaylistModal.hide();
      openPlaylistModal(null);
    });

    // Save Profile
    dom.saveProfileBtn.addEventListener('click', () => {
      const nextName = dom.profileNameInput.value.trim();
      if (!nextName) return;
      state.userName = nextName;
      saveState();
      updateUserUI();
      if (['home', 'liked'].includes(currentRoute.name)) renderCurrentView(false);
      profileModal.hide();
      showToast('Profile updated', 'fa-user-check');
    });

    // Cover picker click
    dom.coverPickerGrid.addEventListener('click', e => {
      const btn = e.target.closest('[data-pick-cover]');
      if (!btn) return;
      selectedCoverPath = btn.getAttribute('data-pick-cover');
      renderCoverPicker();
    });

    // Add song to playlist modal click
    dom.addToPlaylistList.addEventListener('click', e => {
      const btn = e.target.closest('[data-toggle-song-playlist]');
      if (!btn || !pendingAddSongId) return;
      const plId = btn.getAttribute('data-toggle-song-playlist');
      const pl = getPlaylist(plId);
      if (!pl) return;
      if (pl.songs.includes(pendingAddSongId)) {
        pl.songs = pl.songs.filter(id => id !== pendingAddSongId);
        showToast(`Removed from "${pl.name}"`, 'fa-minus');
      } else {
        pl.songs.push(pendingAddSongId);
        showToast(`Added to "${pl.name}"`, 'fa-circle-check');
      }
      saveState();
      updateSidebarMeta();
      if (currentRoute.name === 'playlist' && currentRoute.param === plId) renderCurrentView(false);
      openAddToPlaylistModal(pendingAddSongId);
    });

    // Dynamic ambient hero tint on hovering quick/media cards
    dom.viewContainer.addEventListener('pointerover', e => {
      if (currentRoute.name !== 'home') return;
      const card = e.target.closest('.quick-card[data-tint]');
      if (card) setHeroTint(card.getAttribute('data-tint'));
    });

    // Global delegated clicks (handles all dynamically rendered cards, rows, nav, actions)
    document.addEventListener('click', e => {
      const target = e.target;

      // Priority action buttons (stop propagation to parent card/row)
      const likeBtn = target.closest('[data-like-song]');
      if (likeBtn) {
        e.stopPropagation();
        toggleLike(likeBtn.getAttribute('data-like-song'));
        return;
      }

      const addSongBtn = target.closest('[data-open-add-song]');
      if (addSongBtn) {
        e.stopPropagation();
        openAddToPlaylistModal(addSongBtn.getAttribute('data-open-add-song'));
        return;
      }

      const queueSongBtn = target.closest('[data-queue-song]');
      if (queueSongBtn) {
        e.stopPropagation();
        addToQueue(queueSongBtn.getAttribute('data-queue-song'));
        return;
      }

      const removeQueueBtn = target.closest('[data-remove-queue]');
      if (removeQueueBtn) {
        e.stopPropagation();
        const id = removeQueueBtn.getAttribute('data-remove-queue');
        playbackQueue = playbackQueue.filter(x => x !== id);
        renderQueuePanel();
        return;
      }

      if (target.closest('#clearQueueBtn')) {
        playbackQueue = SONGS.map(s => s.id);
        renderQueuePanel();
        showToast('Queue reset to all songs', 'fa-list-ul');
        return;
      }

      const removeFromPlBtn = target.closest('[data-remove-from-playlist]');
      if (removeFromPlBtn) {
        e.stopPropagation();
        const pl = getPlaylist(removeFromPlBtn.getAttribute('data-remove-from-playlist'));
        const sid = removeFromPlBtn.getAttribute('data-song-remove');
        if (pl && sid) {
          pl.songs = pl.songs.filter(id => id !== sid);
          saveState();
          renderCurrentView(false);
          showToast(`Removed from "${pl.name}"`, 'fa-trash-can');
        }
        return;
      }

      const quickAddPl = target.closest('[data-quick-add-pl]');
      if (quickAddPl) {
        e.stopPropagation();
        const pl = getPlaylist(quickAddPl.getAttribute('data-quick-add-pl'));
        const sid = quickAddPl.getAttribute('data-song-add');
        if (pl && sid && !pl.songs.includes(sid)) {
          pl.songs.push(sid);
          saveState();
          renderCurrentView(false);
          showToast(`Added to "${pl.name}"`, 'fa-circle-check');
        }
        return;
      }

      const playLikedBtn = target.closest('[data-play-liked]');
      if (playLikedBtn) {
        e.stopPropagation();
        const ids = state.likedSongs.filter(getSong);
        if (ids.length) togglePlayPause(ids[0], ids);
        else showToast('No liked songs yet!', 'fa-heart');
        return;
      }

      const playPlBtn = target.closest('[data-play-playlist]');
      if (playPlBtn) {
        e.stopPropagation();
        const pl = getPlaylist(playPlBtn.getAttribute('data-play-playlist'));
        if (pl && pl.songs.length) togglePlayPause(pl.songs[0], pl.songs);
        else showToast('Add songs to this playlist first', 'fa-music');
        return;
      }

      const playAlbumBtn = target.closest('[data-play-album]');
      if (playAlbumBtn) {
        e.stopPropagation();
        const al = getAlbum(playAlbumBtn.getAttribute('data-play-album'));
        if (al && al.songs.length) togglePlayPause(al.songs[0], al.songs);
        return;
      }

      const playArtistBtn = target.closest('[data-play-artist]');
      if (playArtistBtn) {
        e.stopPropagation();
        const ids = SONGS.filter(s => s.artistId === playArtistBtn.getAttribute('data-play-artist')).map(s => s.id);
        if (ids.length) togglePlayPause(ids[0], ids);
        return;
      }

      const shuffleListBtn = target.closest('[data-shuffle-list]');
      if (shuffleListBtn) {
        const list = shuffleListBtn.getAttribute('data-shuffle-list').split(',').filter(Boolean);
        if (list.length) {
          state.shuffle = true;
          updateModeButtonsUI();
          saveState();
          const randId = list[Math.floor(Math.random() * list.length)];
          loadSong(randId, true, list);
          showToast('Shuffling tracks', 'fa-shuffle');
        }
        return;
      }

      const playSongBtn = target.closest('[data-play-song]');
      if (playSongBtn) {
        e.stopPropagation();
        const ctxStr = playSongBtn.getAttribute('data-context');
        const ctx = ctxStr ? ctxStr.split(',').filter(Boolean) : null;
        togglePlayPause(playSongBtn.getAttribute('data-play-song'), ctx);
        return;
      }

      // Edit / Delete Playlist
      const editPlBtn = target.closest('[data-edit-playlist]');
      if (editPlBtn) {
        openPlaylistModal(editPlBtn.getAttribute('data-edit-playlist'));
        return;
      }

      const deletePlBtn = target.closest('[data-delete-playlist]');
      if (deletePlBtn) {
        const id = deletePlBtn.getAttribute('data-delete-playlist');
        const pl = getPlaylist(id);
        if (pl && confirm(`Delete playlist "${pl.name}"?`)) {
          state.playlists = state.playlists.filter(p => p.id !== id);
          saveState();
          showToast(`Deleted "${pl.name}"`, 'fa-trash-can');
          navigate('library');
        }
        return;
      }

      // Follow artist toggle
      const followBtn = target.closest('[data-toggle-follow]');
      if (followBtn) {
        const aid = followBtn.getAttribute('data-toggle-follow');
        const artist = getArtist(aid);
        if (state.followedArtists.includes(aid)) {
          state.followedArtists = state.followedArtists.filter(id => id !== aid);
          showToast(`Unfollowed ${artist?.name || 'artist'}`, 'fa-user-minus');
        } else {
          state.followedArtists.push(aid);
          showToast(`Following ${artist?.name || 'artist'}`, 'fa-user-check');
        }
        saveState();
        renderCurrentView(false);
        return;
      }

      // Clear History & Empty Search Reset
      if (target.closest('#clearHistoryBtn')) {
        state.recentlyPlayed = [];
        saveState();
        renderCurrentView(false);
        showToast('Listening history cleared', 'fa-clock-rotate-left');
        return;
      }

      if (target.closest('#clearSearchEmptyBtn')) {
        searchQuery = '';
        dom.globalSearchInput.value = '';
        dom.globalSearchClear.classList.add('d-none');
        renderCurrentView(false);
        return;
      }

      // Filter chips
      const homeFilterBtn = target.closest('[data-home-filter]');
      if (homeFilterBtn) {
        homeFilter = homeFilterBtn.getAttribute('data-home-filter');
        renderCurrentView(false);
        return;
      }

      const libFilterBtn = target.closest('[data-library-filter]');
      if (libFilterBtn) {
        libraryFilter = libFilterBtn.getAttribute('data-library-filter');
        renderCurrentView(false);
        return;
      }

      const genreBtn = target.closest('[data-genre-search]');
      if (genreBtn) {
        searchQuery = genreBtn.getAttribute('data-genre-search');
        dom.globalSearchInput.value = searchQuery;
        dom.globalSearchClear.classList.remove('d-none');
        renderCurrentView(false);
        return;
      }

      // Custom actions
      const actionEl = target.closest('[data-action]');
      if (actionEl) {
        const act = actionEl.getAttribute('data-action');
        if (act === 'open-create-playlist') openPlaylistModal(null);
        else if (act === 'open-profile') openProfileModal();
        else if (act === 'reset-library') {
          if (confirm('Reset all liked songs, custom playlists, and history to defaults?')) {
            localStorage.removeItem(STORAGE_KEY);
            window.location.reload();
          }
        }
        return;
      }

      // Open Artist / Album / Playlist / Nav
      const openArtistEl = target.closest('[data-open-artist]');
      if (openArtistEl) {
        e.stopPropagation();
        navigate('artist', openArtistEl.getAttribute('data-open-artist'));
        return;
      }

      const openAlbumEl = target.closest('[data-open-album]');
      if (openAlbumEl) {
        navigate('album', openAlbumEl.getAttribute('data-open-album'));
        return;
      }

      const openPlEl = target.closest('[data-open-playlist]');
      if (openPlEl) {
        navigate('playlist', openPlEl.getAttribute('data-open-playlist'));
        return;
      }

      const navEl = target.closest('[data-nav]');
      if (navEl) {
        const libJump = navEl.getAttribute('data-lib-jump');
        if (libJump) libraryFilter = libJump;
        navigate(navEl.getAttribute('data-nav'));
        return;
      }

      // Clicking a song card or table row plays that song
      const songCard = target.closest('[data-song-card]');
      if (songCard) {
        const ctxStr = songCard.getAttribute('data-context');
        const ctx = ctxStr ? ctxStr.split(',').filter(Boolean) : null;
        togglePlayPause(songCard.getAttribute('data-song-card'), ctx);
        return;
      }

      const trackRow = target.closest('.track-row[data-song-id]');
      if (trackRow) {
        const ctxStr = trackRow.getAttribute('data-context');
        const ctx = ctxStr ? ctxStr.split(',').filter(Boolean) : null;
        togglePlayPause(trackRow.getAttribute('data-song-id'), ctx);
      }
    });

    // Helpful keyboard shortcuts
    document.addEventListener('keydown', e => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;
      if (typing) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === 'ArrowRight') {
        if (Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
          updateProgressUI();
        }
      } else if (e.key === 'ArrowLeft') {
        audio.currentTime = Math.max(0, audio.currentTime - 5);
        updateProgressUI();
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key === '/') {
        e.preventDefault();
        dom.globalSearchInput.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. INITIALIZATION
     ------------------------------------------------------------------------ */
  function init() {
    dom.appShell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    updateUserUI();
    updateVolumeUI();
    updateModeButtonsUI();
    updateSidebarMeta();
    loadSong(state.currentSongId || SONGS[0].id, false, SONGS.map(s => s.id));
    renderCurrentView(false);
    attachEvents();
    updateHistoryButtons();

    // Gracefully hide preloader
    setTimeout(() => {
      dom.appLoader.classList.add('hidden');
    }, 320);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
