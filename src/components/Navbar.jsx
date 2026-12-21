import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Copy Server IP
const copyIP = async () => {
  try {
    await navigator.clipboard.writeText("inspiremc.fun");

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 500);

  } catch (error) {
    console.log("Copy failed:", error);
  }
};

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-purple-200 shadow-sm">
      <div className="flex items-center justify-between px-5 md:px-10 xl:px-40 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-extrabold">
          <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#7443d8] text-white">
            ⬢
          </div>
          <p>
            Inspire<span className="text-[#7443d8]">MC</span>
          </p>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 text-sm font-semibold">
          <a
            href="#home"
            className="px-4 py-2 rounded-xl bg-purple-100 text-[#7443d8]"
          >
            Home
          </a>

          <a href="#rules" className="px-4 py-2 rounded-xl hover:bg-purple-50">
            Rules
          </a>

          <a href="#modes" className="px-4 py-2 rounded-xl hover:bg-purple-50">
            Modes
          </a>

          <a href="#store" className="px-4 py-2 rounded-xl hover:bg-purple-50">
            Ranks
          </a>
        </div>

        {/* Desktop Copy IP */}
<button
  onClick={copyIP}
  className="hidden md:block border border-purple-200 px-4 py-2 rounded-xl text-sm font-bold text-[#7443d8] hover:bg-purple-50 cursor-pointer transition-all"
>
  {copied ? (
    <span className="text-emerald-600">✓ Copied!</span>
  ) : (
    <>
      <span className="text-emerald-600">●</span> inspiremc.fun ⧉
    </>
  )}
</button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-[#7443d8] cursor-pointer"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-2 px-5 pb-4 text-sm font-semibold">
          <a
            onClick={() => setMenuOpen(false)}
            href="#home"
            className="w-full text-center px-4 py-2 rounded-xl bg-purple-100 text-[#7443d8]"
          >
            Home
          </a>

          <a
            onClick={() => setMenuOpen(false)}
            href="#rules"
            className="w-full text-center px-4 py-2 rounded-xl hover:bg-purple-50"
          >
            Rules
          </a>

          <a
            onClick={() => setMenuOpen(false)}
            href="#modes"
            className="w-full text-center px-4 py-2 rounded-xl hover:bg-purple-50"
          >
            Modes
          </a>

          <a
            onClick={() => setMenuOpen(false)}
            href="#store"
            className="w-full text-center px-4 py-2 rounded-xl hover:bg-purple-50"
          >
            Ranks
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
