import heroBg from "../assets/hero-bg.jpg";
import discordIcon from "../assets/discord.png";
import economyIcon from "../assets/icon-economy.png";
import pvpIcon from "../assets/icon-pvp.png";
import survivalIcon from "../assets/icon-survival.png";
import eventsIcon from "../assets/icon-events.png";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <main className="min-h-screen bg-[#f9f8ff] text-[#25164f]">

      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[350px] sm:min-h-[500px] flex flex-col items-center px-5 pt-12 pb-12 text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-transparent from-60% to-[#f9f8ff]"></div>

        <div className="relative z-10 flex flex-col items-center">
          <p className="bg-white/80 px-4 py-2 rounded-full text-xs font-extrabold tracking-wider text-[#7443d8]">
            ✦ A MINECRAFT NETWORK
          </p>

          <h1 className="mt-4 text-6xl sm:text-[112px] leading-none font-extrabold tracking-tighter">
            Inspire<span className="text-[#7443d8]">MC</span>
          </h1>

          <p className="mt-4 text-lg font-bold">
            Your next Minecraft adventure starts here.
          </p>

          <a
            href="#quick-start"
            className="mt-5 bg-[#7443d8] px-6 py-3 rounded-xl text-sm font-bold text-white hover:bg-purple-800 hover:scale-105 transition duration-300 shadow-lg shadow-purple-300"
          >
            How to Join ↓
          </a>
        </div>

        {/* Side Cards */}
        <div className="relative z-10 hidden sm:flex sm:flex-row gap-4 mt-8 lg:contents"> 

          {/* Server Card */}
          <div className="lg:absolute lg:top-52 lg:left-10 xl:left-40 w-56 bg-white/90 rounded-2xl p-4 text-left shadow-lg shadow-purple-200">
            <div className="flex justify-between items-center">
              <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-purple-100 text-[#7443d8]">
                ▤
              </div>
              <p className="bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold text-emerald-700">
                ●
              </p>
            </div>

            <h3 className="mt-3 text-lg font-extrabold">inspiremc.fun</h3>
            <p className="text-sm text-[#615a7d]">Bedrock Port 19136</p>
          </div>

          {/* Discord Card */}
          <a
            href="https://discord.gg/inspiremc"
            target="_blank"
            rel="noreferrer"
            className="lg:absolute lg:top-52 lg:right-10 xl:right-40 w-56 bg-white/90 rounded-2xl p-4 text-left shadow-lg shadow-purple-200"
          >
            <div className="flex justify-between items-center">
              <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-purple-100">
                <img src={discordIcon} alt="Discord" className="w-5 h-5" />
              </div>
            </div>

            <h3 className="mt-3 font-extrabold">discord.gg/inspiremc ↗</h3>
            <p className="text-sm text-[#615a7d]">Join our Discord</p>
          </a>
        </div>
      </section>

      {/* Game Modes */}
      <section id="modes" className="px-5 md:px-10 xl:px-40 pt-2">
        <div className="mb-6">
          <p className="text-[#7443d8] text-sm font-extrabold tracking-wider">
            ◆ THE GAME NETWORK
          </p>
          <h2 className="text-4xl font-extrabold mt-1">Pick A Mode</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Survival */}
          <div className="bg-white border border-purple-100 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition duration-300">
            <div className="relative h-28 bg-amber-100 text-amber-900">
              <p className="absolute top-3 left-3 bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-emerald-800">
                ● Live
              </p>
              <img src={economyIcon} alt="Economy" className="absolute top-5 right-5 w-20 h-20" />
              <p className="absolute bottom-3 left-4 font-mono text-xs font-bold">
                01 / TRADE & BUILD
              </p>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-extrabold">Survival ↗</h3>
              <p className="text-sm text-[#615a7d] mt-2">survival about..,,</p>
            </div>
          </div>

          {/* Practice */}
          <div className="bg-white border border-purple-100 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition duration-300">
            <div className="relative h-28 bg-violet-100 text-violet-900">
              <p className="absolute top-3 left-3 bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-emerald-800">
                ● Live
              </p>
              <img src={pvpIcon} alt="PvP" className="absolute top-5 right-5 w-20 h-20" />
              <p className="absolute bottom-3 left-4 font-mono text-xs font-bold">
                02 / COMPETE
              </p>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-extrabold">Inspire Practice ↗</h3>
              <p className="text-sm text-[#615a7d] mt-2">
                Gear up and prove yourself in the arena.
              </p>
            </div>
          </div>

          {/* Lifesteal */}
          <div className="bg-white border border-purple-100 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition duration-300">
            <div className="relative h-28 bg-green-100 text-green-900">
              <p className="absolute top-3 left-3 bg-white/80 px-3 py-1 rounded-full text-xs font-bold">
                Live
              </p>
              <img src={survivalIcon} alt="Survival" className="absolute top-5 right-5 w-20 h-20" />
              <p className="absolute bottom-3 left-4 font-mono text-xs font-bold">
                03 / EXPLORE
              </p>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-extrabold">Lifesteal ↗</h3>
              <p className="text-sm text-[#615a7d] mt-2">aboutt</p>
            </div>
          </div>

          {/* Minigames */}
          <div className="bg-white border border-purple-100 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition duration-300">
            <div className="relative h-28 bg-pink-100 text-pink-900">
              <p className="absolute top-3 left-3 bg-white/80 px-3 py-1 rounded-full text-xs font-bold">
                Coming Soon
              </p>
              <img src={eventsIcon} alt="Events" className="absolute top-5 right-5 w-20 h-20" />
              <p className="absolute bottom-3 left-4 font-mono text-xs font-bold">
                04 / PLAY TOGETHER
              </p>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-extrabold">Minigames ↗</h3>
              <p className="text-sm text-[#615a7d] mt-2">aboutt</p>
            </div>
          </div>

        </div>
      </section>

      {/* Quick Start */}
      <section id="quick-start" className="px-5 md:px-10 xl:px-40 pt-16 pb-12">
        <p className="text-[#7443d8] text-sm font-extrabold tracking-wider">
          ◆ QUICK START
        </p>

        <h2 className="text-4xl font-extrabold mt-2">Ready To Play?</h2>

        <p className="text-[#615a7d] mt-2">
          Join InspireMC and start your adventure today.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

          {/* Java */}
          <div className="bg-white border border-purple-100 rounded-2xl p-6">
            <p className="text-sm font-bold text-[#7443d8]">JAVA EDITION</p>
            <h3 className="text-2xl font-extrabold mt-2">Join Java Server</h3>
            <p className="text-[#615a7d] text-sm mt-2">
              Server IP: inspiremc.fun
            </p>
            <button
              onClick={() => navigator.clipboard.writeText("inspiremc.fun")}
              className="mt-4 px-5 py-2 rounded-xl bg-[#7443d8] text-white font-bold text-sm hover:bg-purple-800"
            >
              Copy IP ⧉
            </button>
          </div>

          {/* Bedrock */}
          <div className="bg-white border border-purple-100 rounded-2xl p-6">
            <p className="text-sm font-bold text-[#7443d8]">BEDROCK EDITION</p>
            <h3 className="text-2xl font-extrabold mt-2">Join Bedrock Server</h3>
            <p className="text-[#615a7d] text-sm mt-2">IP: inspiremc.fun</p>
            <p className="text-[#615a7d] text-sm">Port: 19136</p>
            <button
              onClick={() => navigator.clipboard.writeText("inspiremc.fun")}
              className="mt-4 px-5 py-2 rounded-xl bg-[#7443d8] text-white font-bold text-sm hover:bg-purple-800"
            >
              Copy IP ⧉
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-purple-200 px-5 md:px-10 xl:px-40 py-7">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2 text-xl font-extrabold">
            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#7443d8] text-white">
              ⬢
            </div>
            <p>
              Inspire<span className="text-[#7443d8]">MC</span>
            </p>
          </div>

          <p className="text-sm text-[#615a7d] text-center">
            © 2026 InspireMC. All rights reserved.
          </p>

          <a
            href="https://discord.gg/inspiremc"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-bold text-[#7443d8] hover:text-purple-900"
          >
            Discord Community ↗
          </a>
        </div>
      </footer>

    </main>
  );
}

export default Home;