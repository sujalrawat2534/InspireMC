import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Rules() {
  const rules = [
    {
      number: "01",
      title: "Respect Everyone",
      description: "Treat all players with respect. No bullying, harassment or toxic behaviour.",
    },
    {
      number: "02",
      title: "No Cheating",
      description: "Hacks, cheats, unfair modifications and exploiting are not allowed.",
    },
    {
      number: "03",
      title: "No Griefing",
      description: "Do not destroy, steal or damage other players' builds and items.",
    },
    {
      number: "04",
      title: "No Spamming",
      description: "Avoid repeated messages, excessive caps and unnecessary chat spam.",
    },
    {
      number: "05",
      title: "No Advertising",
      description: "Advertising other servers or unrelated promotions is prohibited.",
    },
    {
      number: "06",
      title: "No Exploiting",
      description: "Do not abuse bugs, glitches or unintended game mechanics.",
    },
    {
      number: "07",
      title: "Follow Staff",
      description: "Respect staff members and follow their instructions.",
    },
    {
      number: "08",
      title: "Have Fun",
      description: "Play fairly, enjoy the game and help keep InspireMC friendly.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f9f8ff] text-[#25164f]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="text-center mb-12">
          <p className="text-sm font-extrabold text-[#7443d8]">
            ◆ PLAY FAIR
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
            Server Rules
          </h1>

          <p className="mt-4 text-[#615a7d]">
            Follow these rules and help us maintain a friendly community.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rules.map((rule) => (
            <div
              key={rule.number}
              className="bg-white border border-purple-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <p className="text-sm font-extrabold text-[#7443d8]">
                RULE {rule.number}
              </p>

              <h2 className="text-xl font-extrabold mt-4">
                {rule.title}
              </h2>

              <p className="text-sm text-[#615a7d] mt-3 leading-6">
                {rule.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-purple-100 border border-purple-200 rounded-2xl p-7 text-center">
          <h2 className="text-2xl font-extrabold">
            Play Fair. Stay Friendly.
          </h2>

          <p className="text-[#615a7d] mt-2">
            Not following the rules may result in warnings or punishments.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Rules;
