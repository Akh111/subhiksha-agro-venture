export default function SubhikshaAgroWebsite() {
  const logo = "/images/logo.svg";

  const sections = [
    {
      title: "Plantation Rehabilitation",
      desc: "Scientific restoration of neglected coffee, arecanut, and black pepper plantations in the Western Ghats.",
      image: "/images/rehabi.png",
    },
    {
      title: "Scientific Farming",
      desc: "Climate-resilient farming systems designed for the high rainfall Malnad ecosystem.",
      image: "/images/scientific.png",
    },
    {
      title: "Nursery Development",
      desc: "High-quality coffee, arecanut, and pepper planting material for sustainable plantation growth.",
      image:
        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Post Harvest Processing",
      desc: "Integrated coffee, areca, and pepper processing infrastructure focused on value addition.",
      image: "/images/post.png",
    },
  ];

  const stats = [
    { label: "Operational Land", value: "70 Acres" },
    { label: "Expansion Target", value: "270 Acres" },
    { label: "Workers", value: "45+" },
    { label: "Funding Requirement", value: "₹5 Cr" },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-white text-gray-900">
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        <img
          src="/images/banner_back.png"
          className="absolute inset-0 h-full w-full object-cover"
          alt="Banner"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-16 text-center sm:px-6">
          <div className="max-w-5xl">
            <div className="mb-8 flex items-center justify-center">
              <div className="rounded-full bg-white/95 p-4 shadow-2xl backdrop-blur">
                <img
                  src={logo}
                  alt="Subhiksha Agro Venture Logo"
                  className="h-24 w-24 rounded-full object-cover sm:h-32 sm:w-32 md:h-44 md:w-44"
                />
              </div>
            </div>

            <div className="mb-6 inline-flex max-w-full flex-wrap items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs text-white backdrop-blur sm:text-sm">
              Western Ghats • Climate Resilient Agriculture • Scientific
              Plantation Management
            </div>

            <h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">
              Restoring Neglected Plantations Through Scientific Farming
            </h1>

            <p className="mx-auto mb-8 max-w-3xl px-2 text-base leading-7 text-gray-200 sm:text-lg md:text-xl">
              Subhiksha Agro Venture is a climate-resilient plantation
              rehabilitation and integrated agri value-chain enterprise focused
              on restoring coffee, arecanut, and black pepper plantations in
              Karnataka’s Western Ghats.
            </p>

            <div className="mb-10 text-lg font-medium italic text-green-300 sm:text-xl">
              “From Responsible Hands to Healthy Table”
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="rounded-2xl bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-xl transition hover:bg-green-700 sm:px-8 sm:py-4 sm:text-lg">
                Explore Our Mission
              </button>

              <button className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:px-8 sm:py-4 sm:text-lg">
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
              About Us
            </div>

            <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Building a Sustainable Plantation Ecosystem for the Malnad Region
            </h2>

            <p className="mb-5 text-base leading-8 text-gray-700 sm:text-lg">
              Subhiksha Agro Venture is based in Sringeri Taluk of
              Chikkamagaluru district, Karnataka. We focus on scientific
              rehabilitation of neglected plantation lands through
              climate-resilient farming, centralized plantation management,
              nursery infrastructure, and post-harvest value addition.
            </p>

            <p className="text-base leading-8 text-gray-700 sm:text-lg">
              Our mission is to restore productivity, profitability, and
              sustainability across coffee, arecanut, and black pepper
              plantations while generating rural employment and strengthening
              the Western Ghats plantation economy.
            </p>
          </div>

          <div>
            <img
              src="/images/belowfoot.png"
              alt="Plantation"
              className="h-[300px] w-full rounded-3xl object-cover shadow-2xl sm:h-[400px] md:h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-green-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-white p-6 text-center shadow-lg sm:p-10"
            >
              <div className="mb-3 text-3xl font-bold text-green-700 sm:text-4xl">
                {stat.value}
              </div>

              <div className="text-sm text-gray-600 sm:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="mb-14 text-center">
          <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
            The Challenge
          </div>

          <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
            The Western Ghats Plantation Economy is Under Stress
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {[
            "Climate uncertainty and excessive rainfall variability",
            "Increasing labour shortages and rising cultivation costs",
            "Neglected plantations and declining productivity",
            "Lack of scientific farming adoption",
            "Poor quality nursery material",
            "Migration of younger generations away from farming",
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-xl font-bold text-green-700 sm:h-14 sm:w-14 sm:text-2xl">
                {i + 1}
              </div>

              <p className="text-base leading-7 text-gray-700 sm:text-lg">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION */}
      <section className="bg-gray-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
              Our Solution
            </div>

            <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
              Scientific Rehabilitation of Plantation Ecosystems
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.title}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur"
              >
                <img
                  src={section.image}
                  alt={section.title}
                  className="h-56 w-full object-cover sm:h-72"
                />

                <div className="p-6 sm:p-8">
                  <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
                    {section.title}
                  </h3>

                  <p className="text-base leading-8 text-gray-300 sm:text-lg">
                    {section.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REHABILITATION */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:items-center">
          <div>
            <img
              src="/images/trans.png"
              alt="Transformation"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
              Rehabilitation Model
            </div>

            <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
              Transforming Neglected Plantations into Profitable Ecosystems
            </h2>

            <div className="space-y-6 text-base leading-8 text-gray-700 sm:text-lg">
              <p>
                Most neglected plantations currently generate only ₹80,000 to
                ₹1 lakh per acre annually.
              </p>

              <p>
                Through scientific farming, drainage correction, shade
                management, fertigation, and centralized labour systems, our
                target is to achieve ₹2.5–3 lakh annual revenue per acre within
                24 months.
              </p>

              <div className="rounded-3xl bg-green-50 p-6 sm:p-8">
                <div className="mb-2 text-sm uppercase tracking-[0.3em] text-green-700">
                  Target Outcome
                </div>

                <div className="text-3xl font-bold text-green-800 sm:text-4xl">
                  ₹2.5–3 Lakhs
                </div>

                <div className="mt-2 text-gray-600">
                  Annual Revenue Per Acre After Scientific Rehabilitation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NURSERY */}
      <section className="bg-green-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
              Nursery Development
            </div>

            <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
              High Quality Planting Material for the Future
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-6 text-base leading-8 text-gray-700 sm:text-lg">
                The Malnad region currently faces severe shortage of reliable
                planting material. We are developing a scientific nursery
                ecosystem focused on producing healthy, high-quality coffee,
                arecanut, and black pepper plants.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  "1 Lakh Coffee Plants",
                  "1 Lakh Arecanut Plants",
                  "1 Lakh Pepper Plants",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white p-6 text-center shadow-lg"
                  >
                    <div className="font-semibold text-green-700">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img
                src="/images/high.png"
                alt="Nursery"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="mb-16 text-center">
          <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
            Impact
          </div>

          <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
            Building a Sustainable Plantation Ecosystem
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {[
            {
              title: "270 Acres",
              desc: "Target plantation restoration",
            },
            {
              title: "Rural Employment",
              desc: "Skilled and unskilled workforce generation",
            },
            {
              title: "Climate Resilience",
              desc: "Scientific farming systems for long-term sustainability",
            },
            {
              title: "Farmer Prosperity",
              desc: "Improved productivity and income generation",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8"
            >
              <div className="mb-4 text-2xl font-bold text-green-700 sm:text-3xl">
                {item.title}
              </div>

              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-800 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-200">
            Partner With Us
          </div>

          <h2 className="mb-8 text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
            Join Us in Restoring the Western Ghats Plantation Economy
          </h2>

          <p className="mx-auto mb-10 max-w-3xl text-base leading-8 text-green-100 sm:text-lg">
            We invite plantation owners, investors, institutions, and
            sustainable agriculture partners to collaborate with Subhiksha Agro
            Venture.
          </p>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <button className="rounded-2xl bg-white px-6 py-3 text-base font-semibold text-green-800 shadow-xl transition hover:bg-green-50 sm:px-8 sm:py-4 sm:text-lg">
              Explore Investment Opportunities
            </button>

            <button className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:px-8 sm:py-4 sm:text-lg">
              Contact Our Team
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-14 text-gray-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center lg:flex-row lg:text-left">
          <div>
            <div className="mb-3 text-2xl font-bold text-white">
              Subhiksha Agro Venture
            </div>

            <div className="italic text-green-400">
              “From Responsible Hands to Healthy Table”
            </div>
          </div>

          <div className="space-y-2">
            <div>Sringeri Taluk, Chikkamagaluru District</div>
            <div>Karnataka • Western Ghats Region</div>
          </div>

          <div className="space-y-2">
            <div>Email:</div>
            <div>Phone: </div>
          </div>
        </div>
      </footer>
    </div>
  );
}