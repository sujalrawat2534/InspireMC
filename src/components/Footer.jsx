import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white border-t border-purple-200 px-6 md:px-12 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-extrabold text-[#7443d8]">
            ◆ INSPIREMC
          </h2>
          <p className="text-sm text-[#615a7d] mt-1">
            Your adventure begins here!
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-5 text-sm font-semibold text-[#615a7d]">
          <Link to="/" className="hover:text-[#7443d8]">Home</Link>
          <Link to="/ranks" className="hover:text-[#7443d8]">Ranks</Link>
          <Link to="/rules" className="hover:text-[#7443d8]">Rules</Link>
          <Link to="/about" className="hover:text-[#7443d8]">About</Link>
        </div>

        {/* Discord */}
        <a
          href="https://discord.gg/inspiremc"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-[#7443d8] hover:text-[#6033bd]"
        >
          Join Discord →
        </a>

      </div>

      <p className="text-sm text-[#615a7d] text-center mt-7">
        © 2026 InspireMC. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;