import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const location = useLocation();

  const copyIP = async () => {
    try {
      await navigator.clipboard.writeText("inspiremc.fun");
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const linkStyle = (path) => {
    return `px-3 py-2 rounded-xl whitespace-nowrap transition ${
      location.pathname === path
        ? "bg-purple-100 text-[#7443d8]"
        : "hover:bg-purple-50"
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-purple-200 shadow-sm">

      {/* Top Navbar */}
      <div className="flex items-center justify-between px-4 md:px-10 xl:px-40 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
          <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#7443d8] text-white">
            ⬢
          </div>

          <p>
            Inspire<span className="text-[#7443d8]">MC</span>
          </p>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 text-sm font-semibold">
          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/ranks" className={linkStyle("/ranks")}>Ranks</Link>
          <Link to="/rules" className={linkStyle("/rules")}>Rules</Link>
          <Link to="/about" className={linkStyle("/about")}>About</Link>
        </div>

        {/* Desktop Copy IP */}
        <button
          onClick={copyIP}
          className="hidden md:block border border-purple-200 px-4 py-2 rounded-xl text-sm font-bold text-[#7443d8] hover:bg-purple-50 cursor-pointer transition"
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
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-[#7443d8] cursor-pointer"
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Always Visible Mobile Navigation */}
      <div className="md:hidden flex items-center justify-center gap-1 px-2 pb-3 text-xs font-bold">

        <Link to="/" className={linkStyle("/")}>Home</Link>
        <Link to="/ranks" className={linkStyle("/ranks")}>Ranks</Link>
        <Link to="/rules" className={linkStyle("/rules")}>Rules</Link>
        <Link to="/about" className={linkStyle("/about")}>About</Link>

      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-2 px-5 pb-4 text-sm font-semibold">

          {/* Back Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="w-full text-left px-4 py-3 rounded-xl bg-purple-100 text-[#7443d8] font-bold hover:bg-purple-200 transition"
          >
            ← Back
          </button>

          {/* Mobile Copy IP */}
          <button
            type="button"
            onClick={copyIP}
            className="w-full border border-purple-200 px-4 py-3 rounded-xl text-[#7443d8] font-bold hover:bg-purple-50 transition"
          >
            {copied ? "✓ Copied!" : "● inspiremc.fun ⧉"}
          </button>

          {/* Discord */}
          <a
            href="https://discord.gg/inspiremc"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center bg-[#7443d8] text-white px-4 py-3 rounded-xl font-bold hover:bg-[#6033bd] transition"
          >
            Join Discord →
          </a>

        </div>
      )}

    </nav>
  );
}

export default Navbar;