import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  const features = [
    {
      icon: "⚔️",
      title: "Multiple Game Modes",
      description: "Explore Survival, Practice, Lifesteal and Minigames.",
    },
    {
      icon: "🌍",
      title: "Friendly Community",
      description: "Meet new players, make friends and enjoy together.",
    },
    {
      icon: "🎉",
      title: "Exciting Events",
      description: "Take part in fun events and exciting challenges.",
    },
    {
      icon: "💜",
      title: "Active Community",
      description: "Stay connected with the InspireMC community on Discord.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f9f8ff] text-[#25164f]">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <p className="text-sm font-extrabold text-[#7443d8]">
          ◆ WHO WE ARE
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-4">
          About <span className="text-[#7443d8]">InspireMC</span>
        </h1>

        <p className="text-[#615a7d] mt-6 max-w-2xl mx-auto leading-7">
          Welcome to InspireMC! Your next Minecraft adventure starts here.
          Explore different game modes, meet new players and become part
          of our growing community.
        </p>

        <a
          href="https://discord.gg/inspiremc"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 bg-[#7443d8] text-white px-7 py-3 rounded-xl font-bold hover:bg-[#6033bd] transition"
        >
          Join Our Community →
        </a>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Why Choose InspireMC?
          </h2>

          <p className="text-[#615a7d] mt-3">
            Discover what makes our server special.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-purple-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="text-3xl">
                {feature.icon}
              </div>

              <h3 className="text-xl font-extrabold mt-5">
                {feature.title}
              </h3>

              <p className="text-sm text-[#615a7d] mt-3 leading-6">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default About;
