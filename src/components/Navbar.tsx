"use client";

import { useState, useEffect } from "react";

const kategori = [
  { label: "Beranda", href: "/" },
  { label: "Berita Utama", href: "/kategori/utama" },
  { label: "Budaya & Adat", href: "/kategori/budaya" },
  { label: "Lingkungan", href: "/kategori/lingkungan" },
  { label: "Ekonomi", href: "/kategori/ekonomi" },
  { label: "Pendidikan", href: "/kategori/pendidikan" },
  { label: "Kesehatan", href: "/kategori/kesehatan" },
  { label: "Opini", href: "/kategori/opini" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeKat, setActiveKat] = useState("Beranda");

  // Tambahkan shadow saat scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      // Arahkan ke halaman hasil pencarian
      window.location.href = `/cari?q=${encodeURIComponent(search)}`;
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      {/* ===== BREAKING NEWS TICKER ===== */}
      <div className="bg-red-700 text-white px-4 py-1.5 flex items-center gap-3 overflow-hidden">
        <span className="bg-white text-red-700 text-[10px] font-bold px-2 py-0.5 tracking-widest uppercase shrink-0">
          TERKINI
        </span>
        <div className="overflow-hidden flex-1">
          <p className="whitespace-nowrap animate-ticker text-xs tracking-wide">
            Pemerintah Papua percepat pembangunan jalan trans-Papua &nbsp;•&nbsp;
            Festival Budaya Baliem 2025 siap digelar Agustus &nbsp;•&nbsp;
            Harga komoditas di Wamena kembali stabil &nbsp;•&nbsp;
            Tim peneliti ungkap spesies baru burung di Mamberamo
          </p>
        </div>
      </div>

      {/* ===== MASTHEAD ===== */}
      <div className="bg-stone-900 px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        {/* Logo & Nama */}
        <a href="/" className="flex flex-col leading-none shrink-0">
          <span
            className="text-white font-black tracking-tight"
            style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px, 4vw, 32px)" }}
          >
            Honai Jurnalis{" "}
            <span className="text-red-400">Kampung</span>
          </span>
          <span className="text-stone-400 text-[9px] tracking-[0.18em] uppercase mt-0.5">
            Suara Tanah Papua • Berita dari Akar Rumput
          </span>
        </a>

        {/* Search — desktop */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex items-center bg-stone-800 border border-stone-700 px-3 py-2 gap-2 rounded w-56 focus-within:border-red-500 transition-colors"
        >
          <svg className="w-4 h-4 text-stone-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari berita..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-white text-sm outline-none placeholder-stone-500 w-full"
          />
        </form>

        {/* Actions — mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-stone-300 p-2"
            aria-label="Cari"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-stone-300 p-2"
            aria-label="Menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Search bar mobile (expand) */}
      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="md:hidden bg-stone-800 px-4 py-2 flex items-center gap-2 border-t border-stone-700"
        >
          <svg className="w-4 h-4 text-stone-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari berita..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
            className="bg-transparent text-white text-sm outline-none placeholder-stone-500 w-full py-1"
          />
        </form>
      )}

      {/* ===== NAVIGASI KATEGORI — desktop ===== */}
      <nav className="hidden md:flex bg-stone-800 border-t border-stone-700 px-4 overflow-x-auto scrollbar-none">
        {kategori.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setActiveKat(item.label)}
            className={`px-4 py-3 text-[11px] tracking-widest uppercase whitespace-nowrap border-b-2 transition-colors duration-150 font-medium ${
              activeKat === item.label
                ? "border-red-500 text-white"
                : "border-transparent text-stone-400 hover:text-white hover:border-stone-500"
            }`}
            style={{ fontFamily: "monospace" }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* ===== NAVIGASI KATEGORI — mobile dropdown ===== */}
      {menuOpen && (
        <nav className="md:hidden bg-stone-800 border-t border-stone-700 flex flex-col">
          {kategori.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActiveKat(item.label);
                setMenuOpen(false);
              }}
              className={`px-6 py-3 text-sm border-b border-stone-700 transition-colors ${
                activeKat === item.label
                  ? "text-white bg-red-700"
                  : "text-stone-300 hover:bg-stone-700 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}