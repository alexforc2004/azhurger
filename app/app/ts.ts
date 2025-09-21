import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

// Resident Evil themed frontend dashboard (single-file React component)
// Requirements / Notes:
// - Uses TailwindCSS for styling (you must have Tailwind set up in your project)
// - Uses framer-motion for smooth animations (install with `npm i framer-motion`)
// - Replace image placeholders (character.image) with your own artwork or URLs
// - Replace `sampleMusicUrl` with your audio file (royalty-free) or let user upload
// - Cursor parallax implemented: images slightly move when cursor moves over stage
// - All characters animated; bosses displayed in "Boss Plaza"; dashboard shows level & power

export default function ResidentEvilDashboard() {
  // sample character data (replace images with your own)
  const [characters] = useState([
    {
      id: "leon",
      name: "Leon S. Kennedy",
      role: "Protagonist",
      level: 45,
      power: 86,
      image: "/assets/leon.png", // replace with real image URL or import
    },
    {
      id: "claire",
      name: "Claire Redfield",
      role: "Survivor",
      level: 43,
      power: 82,
      image: "/assets/claire.png",
    },
    {
      id: "jill",
      name: "Jill Valentine",
      role: "Tactician",
      level: 50,
      power: 90,
      image: "/assets/jill.png",
    },
    {
      id: "chris",
      name: "Chris Redfield",
      role: "Brawler",
      level: 52,
      power: 93,
      image: "/assets/chris.png",
    },
  ]);

  const [bosses] = useState([
    { id: "nemesis", name: "Nemesis", image: "/assets/nemesis.png", danger: 98 },
    { id: "mrx", name: "Mr. X", image: "/assets/mr-x.png", danger: 95 },
    { id: "birkin", name: "William Birkin", image: "/assets/birkin.png", danger: 96 },
  ]);

  // audio
  const sampleMusicUrl = ""; // paste a music URL here (mp3). Leave empty to require upload.
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // parallax state
  const stageRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.onplay = () => setIsPlaying(true);
    audio.onpause = () => setIsPlaying(false);
  }, []);

  function toggleAudio() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play();
    else a.pause();
  }

  function onMove(e) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width; // 0..1
    const y = (e.clientY - rect.top) / rect.height; // 0..1
    setPointer({ x, y });
  }

  const calcParallax = (strength = 20, index = 0) => {
    // return transform style based on pointer
    const dx = (pointer.x - 0.5) * strength * (index + 1);
    const dy = (pointer.y - 0.5) * strength * (index + 1);
    return `translate3d(${dx}px, ${dy}px, 0)`;
  };

  // small helper to render stat bar
  function StatBar({ value, max = 100 }) {
    const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
    return (
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="h-3 rounded-full transition-all"
          style={{ width: `${pct}%`, background: "linear-gradient(90deg,#f97316,#ef4444)" }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Characters stage */}
        <section className="md:col-span-2 bg-black/40 rounded-2xl p-4 shadow-2xl">
          <header className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Survivor Stage</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleAudio}
                className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20"
                title="Play/Pause ambiance music"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
              <label className="text-sm opacity-80">Ambience</label>
            </div>
          </header>

          <div
            ref={stageRef}
            onMouseMove={onMove}
            onMouseLeave={() => setPointer({ x: 0.5, y: 0.5 })}
            className="relative h-96 rounded-xl overflow-hidden bg-[url('/assets/bg-raccoon.jpg')] bg-cover bg-center border border-white/5"
          >
            {/* floating character cards */}
            <div className="absolute inset-0 pointer-events-none">
              {characters.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 * i, type: "spring", stiffness: 70 }}
                  className="absolute w-40 md:w-48 p-2 bg-black/50 rounded-xl backdrop-blur-sm shadow-lg border border-white/5 pointer-events-auto"
                  style={{
                    left: `${8 + i * 22}%`,
                    top: `${20 + (i % 2) * 18}%`,
                    transform: calcParallax(18, i),
                  }}
                  whileHover={{ scale: 1.06 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                      {/* image - replace source */}
                      <img
                        src={c.image}
                        alt={c.name}
                        className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-105"
                        draggable={false}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-xs opacity-80">{c.role}</div>
                      <div className="mt-2">
                        <div className="text-[10px] uppercase opacity-60">Level</div>
                        <StatBar value={c.level} max={60} />
                        <div className="text-[10px] uppercase opacity-60 mt-1">Power</div>
                        <StatBar value={c.power} max={100} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* boss plaza floating at the bottom-right */}
            <div className="absolute right-6 bottom-6 flex gap-3">
              {bosses.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * i }}
                  className="w-36 bg-black/60 rounded-xl p-2 border border-red-900/30 shadow-xl backdrop-blur"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-800">
                      <img src={b.image} alt={b.name} className="w-full h-full object-cover" draggable={false} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{b.name}</div>
                      <div className="text-xs opacity-70">Danger {b.danger}%</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <footer className="mt-4 text-xs opacity-70">Hover over characters to see them animate; move your mouse to create a subtle parallax.</footer>
        </section>

        {/* Right: Dashboard */}
        <aside className="bg-black/40 rounded-2xl p-4 shadow-2xl">
          <h3 className="text-xl font-bold mb-3">Command Dashboard</h3>

          <div className="space-y-4">
            <div className="bg-white/5 p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm opacity-75">Party Power</div>
                  <div className="text-2xl font-bold">{characters.reduce((s, c) => s + c.power, 0)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm opacity-60">Avg Level</div>
                  <div className="font-semibold">{Math.round(characters.reduce((s, c) => s + c.level, 0) / characters.length)}</div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-3 rounded-lg">
              <div className="text-sm opacity-70 mb-2">Characters</div>
              <div className="space-y-2">
                {characters.map((c) => (
                  <div key={c.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-700">
                      <img src={c.image} alt={c.name} className="w-full h-full object-cover" draggable={false} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-xs opacity-60">Lvl {c.level} • Power {c.power}</div>
                    </div>
                    <div className="w-20">
                      <StatBar value={c.power} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="text-sm opacity-70">Audio / Ambience</div>
                <div className="text-xs opacity-60">{isPlaying ? "Playing" : "Stopped"}</div>
              </div>
              <div className="mt-2">
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const url = URL.createObjectURL(f);
                    audioRef.current.src = url;
                    audioRef.current.play().catch(() => {});
                  }}
                  className="text-xs"
                />
                <div className="mt-2 text-xs opacity-60">Or paste a URL into the audio element below in your devtools.</div>
              </div>
            </div>

            <div className="bg-white/5 p-3 rounded-lg">
              <div className="text-sm opacity-70">Boss Plaza</div>
              <div className="grid grid-cols-1 gap-2 mt-2">
                {bosses.map((b) => (
                  <div key={b.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded overflow-hidden bg-gray-800">
                      <img src={b.image} alt={b.name} className="w-full h-full object-cover" draggable={false} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{b.name}</div>
                      <div className="text-xs opacity-60">Threat {b.danger}%</div>
                    </div>
                    <div className="text-sm opacity-70">Engage</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Hidden audio element used for ambience */}
      <audio ref={audioRef} src={sampleMusicUrl} loop />

      <footer className="max-w-6xl mx-auto mt-6 text-sm text-center opacity-60">
        Tip: replace /assets images with animated PNGs or small looping webm for moving portraits. Use higher z-index and subtle motion for spookiness.
      </footer>
    </div>
  );
}
