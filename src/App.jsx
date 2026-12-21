import { useState } from "react";
import heroBg from "./assets/hero-bg.jpg";
import discordIcon from "./assets/discord.png";
import economyIcon from "./assets/icon-economy.png";
import pvpIcon from "./assets/icon-pvp.png";
import survivalIcon from "./assets/icon-survival.png";
import eventsIcon from "./assets/icon-events.png";
import Navbar from "./components/Navbar";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const ranks = [
    { name: "Rank 1", number: "01", color: "bg-slate-100", text: "text-slate-600", perk: "Starter Rank" },
    { name: "Rank 2", number: "02", color: "bg-green-100", text: "text-green-700", perk: "Special Perks" },
    { name: "Rank 3", number: "03", color: "bg-blue-100", text: "text-blue-700", perk: "Extra Benefits" },
    { name: "Rank 4", number: "04", color: "bg-purple-100", text: "text-purple-700", perk: "Exclusive Perks" },
    { name: "Rank 5", number: "05", color: "bg-pink-100", text: "text-pink-700", perk: "Premium Benefits" },
    { name: "Rank 6", number: "06", color: "bg-amber-100", text: "text-amber-700", perk: "Ultimate Rank" },
  ];

  const rules = [
    {
      number: "01",
      title: "Respect Everyone",
      description: "Treat every player with respect. Toxic behaviour and harassment are not allowed.",
    },
    {
      number: "02",
      title: "No Cheating",
      description: "Using hacks, cheats or unfair modifications is strictly prohibited.",
    },
    {
      number: "03",
      title: "No Exploiting",
      description: "Do not abuse glitches, bugs or any unintended game mechanics.",
    },
    {
      number: "04",
      title: "No Spamming",
      description: "Avoid spam, unnecessary messages and advertising in chat.",
    },
    {
      number: "05",
      title: "Follow Staff",
      description: "Listen to staff members and follow their instructions.",
    },
    {
      number: "06",
      title: "Have Fun",
      description: "Play fair, enjoy the game and help keep the community friendly.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f9f8ff] text-[#25164f]">

      {/* Navbar */}
      <Navbar />


      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[500px] flex flex-col items-center px-5 pt-12 pb-12 text-center bg-cover bg-center"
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
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 mt-8 lg:contents">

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

              <p className="bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold text-emerald-700">
                player online list
              </p>
            </div>

            <h3 className="mt-3 font-extrabold">discord.gg/inspir ↗</h3>
            <p className="text-sm text-[#615a7d]">Join our Discord</p>
          </a>

        </div>
      </section>


      {/* Mode Cards */}
      <section id="modes" className="px-5 md:px-10 xl:px-40 pt-2">

        <div className="flex justify-between items-end gap-4 mb-6">

          <div>
            <p className="text-[#7443d8] text-sm font-extrabold tracking-wider">
              ◆ THE GAME NETWORK
            </p>

            <h2 className="text-4xl font-extrabold mt-1">
              Pick A Mode
            </h2>
          </div>

          <a
            href="#modes"
            className="bg-white border border-purple-200 px-4 py-2 rounded-xl text-sm font-bold text-[#7443d8] hover:bg-purple-50"
          >
            All Modes ›
          </a>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Economy */}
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
              <h3 className="text-xl font-extrabold">survival ↗</h3>

              <p className="text-sm text-[#615a7d] mt-2">
                survival about..,,
              </p>
            </div>
          </div>


          {/* Inspire PvP */}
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


          {/* Survival */}
          <div className="bg-white border border-purple-100 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition duration-300">

            <div className="relative h-28 bg-green-100 text-green-900">
              <p className="absolute top-3 left-3 bg-white/80 px-3 py-1 rounded-full text-xs font-bold">
                live
              </p>

              <img src={survivalIcon} alt="Survival" className="absolute top-5 right-5 w-20 h-20" />

              <p className="absolute bottom-3 left-4 font-mono text-xs font-bold">
                03 / EXPLORE
              </p>
            </div>

            <div className="p-4">
              <h3 className="text-xl font-extrabold">lifesteal ↗</h3>

              <p className="text-sm text-[#615a7d] mt-2">
                aboutt
              </p>
            </div>
          </div>


          {/* Events */}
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
              <h3 className="text-xl font-extrabold">upcoming ↗</h3>

              <p className="text-sm text-[#615a7d] mt-2">
                aboutt
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* Quick Start */}
      <section id="quick-start" className="px-5 md:px-10 xl:px-40 pt-16 pb-8">

        <p className="text-[#7443d8] text-sm font-extrabold tracking-wider">
          ◆ QUICK START
        </p>

        <h2 className="text-4xl font-extrabold mt-2">
          Ready To Play?
        </h2>

        <p className="text-[#615a7d] mt-2">
          Join InspireMC and start your adventure today.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

          <div className="bg-white border border-purple-100 rounded-2xl p-6">
            <p className="text-sm font-bold text-[#7443d8]">JAVA EDITION</p>
            <h3 className="text-2xl font-extrabold mt-2">Join Java Server</h3>
            <p className="text-[#615a7d] text-sm mt-2">Server IP: inspiremc.fun</p>

            <button
              onClick={() => navigator.clipboard.writeText("inspiremc.fun")}
              className="mt-4 px-5 py-2 rounded-xl bg-[#7443d8] text-white font-bold text-sm hover:bg-purple-800"
            >
              Copy IP ⧉
            </button>
          </div>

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


      {/* Ranks Section */}
      <section id="store" className="px-5 md:px-10 xl:px-40 pt-12 pb-12">

        <div className="mb-7">
          <p className="text-[#7443d8] text-sm font-extrabold tracking-wider">
            ◆ UNLOCK MORE
          </p>

          <h2 className="text-4xl font-extrabold mt-2">
            Explore Our Ranks
          </h2>

          <p className="text-[#615a7d] mt-2">
            Choose your rank and unlock more possibilities.
          </p>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {ranks.map((rank) => (
            <div
              key={rank.number}
              className="group bg-white border border-purple-100 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100 transition duration-300"
            >

              <div className="flex items-center justify-between">

                <div className={`w-12 h-12 rounded-xl ${rank.color} ${rank.text} flex items-center justify-center text-lg font-extrabold`}>
                  {rank.number}
                </div>

                <span className="text-xs font-bold text-[#7443d8] bg-purple-50 px-3 py-1 rounded-full">
                  INSPIREMC
                </span>

              </div>

              <h3 className="text-2xl font-extrabold mt-5">
                {rank.name}
              </h3>

              <p className="text-sm text-[#615a7d] mt-2">
                {rank.perk}
              </p>

              <div className="border-t border-purple-100 mt-5 pt-4 flex items-center justify-between">
                <span className="text-sm font-bold text-[#7443d8]">
                  View Benefits
                </span>

                <span className="text-xl text-[#7443d8] group-hover:translate-x-1 transition">
                  →
                </span>
              </div>

            </div>
          ))}

        </div>
      </section>


      {/* Rules Section */}
      <section id="rules" className="px-5 md:px-10 xl:px-40 pt-12 pb-16">

        <div className="mb-7">
          <p className="text-[#7443d8] text-sm font-extrabold tracking-wider">
            ◆ PLAY FAIR
          </p>

          <h2 className="text-4xl font-extrabold mt-2">
            Server Rules
          </h2>

          <p className="text-[#615a7d] mt-2">
            Follow these rules and help us keep InspireMC a better place.
          </p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {rules.map((rule) => (
            <div
              key={rule.number}
              className="bg-white border border-purple-100 rounded-2xl p-5 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100 transition duration-300"
            >

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#7443d8] flex items-center justify-center font-extrabold">
                  {rule.number}
                </div>

                <h3 className="text-lg font-extrabold">
                  {rule.title}
                </h3>

              </div>

              <p className="text-sm text-[#615a7d] mt-4 leading-relaxed">
                {rule.description}
              </p>

            </div>
          ))}

        </div>


        <div className="mt-8 bg-purple-100 border border-purple-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <div>
            <h3 className="text-xl font-extrabold">
              Need Help?
            </h3>

            <p className="text-sm text-[#615a7d] mt-1">
              Join our Discord community if you have any questions.
            </p>
          </div>

          <a
            href="https://discord.gg/inspiremc"
            target="_blank"
            rel="noreferrer"
            className="bg-[#7443d8] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-purple-800 transition"
          >
            Join Discord ↗
          </a>

        </div>

      </section>


      {/* Footer / Last Bar */}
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

export default App;