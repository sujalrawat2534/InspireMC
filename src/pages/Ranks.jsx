import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Ranks() {
  const ranks = [
    {
      name: "rank-1",
      price: 1,
      benefits: [
        "",
        "",
        "",
        "",
      ],
    },
    {
      name: "rank-2",
      price: 1,
      benefits: [
        "",
        "",
        "",
        "",
      ],
    },
    {
      name: "ranllk-3",
      price: 1,
      benefits: [
        "",
        "",
        "",
        "",
      ],
    },
    {
      name: "rank4",
      price: 2,
      benefits: [
        "",
        "",
        "",
        "",
      ],
    },
    {
      name: "5",
      price: 1,
      benefits: [
        "",
        "",
        "",
        "",
      ],
    },
    {
      name: "6",
      price: 1,
      benefits: [
        "",
        "",
        "",
        "",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#f9f8ff] text-[#25164f]">
      <Navbar />

      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-extrabold text-[#7443d8]">
            ◆ INSPIREMC STORE
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
            Our Ranks
          </h1>

          <p className="mt-4 text-[#615a7d]">
            Choose your rank and unlock exciting perks!
          </p>
        </div>

        {/* Rank Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {ranks.map((rank, index) => (
            <div
              key={rank.name}
              className={`bg-white border rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col h-full ${
                rank.name === "SUPREME"
                  ? "border-[#7443d8] border-2 shadow-lg"
                  : "border-purple-200"
              }`}
            >
              <p className="text-sm font-bold text-[#7443d8]">
                RANK 0{index + 1}
              </p>

              {/* Popular Badge */}
              {rank.name === "ELITE" && (
                <span className="inline-block mt-3 bg-purple-100 text-[#7443d8] px-3 py-1 rounded-full text-xs font-extrabold w-fit">
                  ★ POPULAR
                </span>
              )}

              {/* Best Value Badge */}
              {rank.name === "SUPREME" && (
                <span className="inline-block mt-3 bg-purple-100 text-[#7443d8] px-3 py-1 rounded-full text-xs font-extrabold w-fit">
                  👑 BEST VALUE
                </span>
              )}

              <h2 className="text-3xl font-extrabold mt-3">
                {rank.name}
              </h2>

              <p className="text-2xl font-extrabold text-[#7443d8] mt-3">
                ₹{rank.price}
              </p>

              <p className="text-[#615a7d] mt-3">
                Exclusive perks and rewards await you!
              </p>

              <div className="border-t border-purple-100 my-6"></div>

              {/* Benefits */}
              <ul className="space-y-3 text-sm text-[#615a7d]">
                {rank.benefits.map((benefit) => (
                  <li key={benefit}>✓ {benefit}</li>
                ))}
              </ul>

              {/* Purchase Button */}
              <a
                href="https://discord.gg/inspiremc"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full mt-auto pt-6"
              >
                <span className="block bg-[#7443d8] text-white py-3 rounded-xl font-bold hover:bg-[#6033bd] transition">
                  Purchase Now →
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default Ranks;