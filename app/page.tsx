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
        "/images/nursery.png",
    },
    {
      title: "Post Harvest Processing",
      desc: "Integrated coffee, areca, and pepper processing infrastructure focused on value addition.",
      image: "/images/post.png",
    },
  ];

  const stats = [
    { label: "Operational Land", value: "120+ Acres" },
    { label: "Expansion Target", value: "500+ Acres" },
    { label: "Workers", value: "45+" },
    { label: "Satisfied Planters", value: "10+" },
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
              Restoring Underproductive Plantations Through Scientific Farming
            </h1>

            <p className="mx-auto mb-8 max-w-3xl px-2 text-base leading-7 text-gray-200 sm:text-lg md:text-xl">
              Subhiksha Agro Venture is a climate-resilient plantation rehabilitation and integrated agri value-chain enterprise focused on restoring coffee, arecanut, and black pepper plantations in Karnataka’s Western Ghats.
From land rehabilitation to harvest management, we handle the complete plantation ecosystem — giving plantation owners the confidence, stability, and peace of mind that their land is in expert hands.
            </p>

            <div className="mb-10 text-lg font-medium italic text-green-300 sm:text-xl">
              “From Responsible Hands to Healthy Table”
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                 href="#mission"
                 className="rounded-2xl bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-xl transition hover:bg-green-700 sm:px-8 sm:py-4 sm:text-lg"
                    >               
               Explore Our Mission
                </a>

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
{/* MISSION SECTION */}
<section
  id="mission"
  className="relative overflow-hidden bg-[#f7f4ea] py-16 sm:py-24"
>
  <div className="absolute inset-0 opacity-10">
    <img
      src="/images/mission-bg.jpg"
      alt="Mission Background"
      className="h-full w-full object-cover"
    />
  </div>

  <div className="relative mx-auto max-w-7xl px-6">
    <div className="mb-14 text-center">
      <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
        Explore Our Mission
      </div>

      <h2 className="mx-auto mb-6 max-w-5xl text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
        Reviving the Western Ghats Plantation Ecosystem Through Scientific Farming
      </h2>

      <p className="mx-auto max-w-4xl text-base leading-8 text-gray-700 sm:text-lg">
        Subhiksha Agro Venture was created with a mission to restore
        underutilized plantation ecosystems in the Malnad region while proving
        that climate-resilient scientific farming can become both profitable
        and sustainable for future generations.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="rounded-3xl bg-white p-8 shadow-xl sm:p-10">
        <div className="mb-5 text-2xl font-bold text-green-700">
          Why We Started
        </div>

        <div className="space-y-5 text-base leading-8 text-gray-700 sm:text-lg">
          <p>
            Across the Western Ghats region, many fertile plantations are
            gradually becoming underproductive due to rising labour shortages,
            climate uncertainty, increasing cultivation costs, and declining
            yields.
          </p>

          <p>
            Younger generations are moving towards urban jobs while traditional
            plantation knowledge is slowly reducing. Many plantation owners are
            finding it difficult to maintain coffee, arecanut, and black pepper
            farms using modern scientific cultivation methods.
          </p>

          <p>
            Subhiksha Agro Venture emerged from firsthand experience facing
            these challenges in the Malnad region. Instead of allowing fertile
            plantation ecosystems to lose productivity, we developed a
            scientific plantation rehabilitation model focused on restoring
            long-term sustainability, productivity, and profitability.
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-green-900 p-8 text-white shadow-2xl sm:p-10">
        <div className="mb-5 text-2xl font-bold text-green-300">
          Our Mission
        </div>

        <div className="space-y-5 text-base leading-8 text-green-50 sm:text-lg">
          <p>
            Our mission is to transform underutilized plantations into
            productive, climate-resilient ecosystems through scientific farming
            practices, centralized plantation management, nursery development,
            and post-harvest value addition.
          </p>

          <p>
            We aim to create a sustainable agricultural ecosystem where
            plantation owners, rural workers, and future generations can benefit
            from profitable and environmentally responsible farming systems.
          </p>

          <p>
            Through scientific rehabilitation and premium value-added products,
            we aspire to build a trusted Western Ghats agricultural brand while
            strengthening rural livelihoods and restoring confidence in farming
            as a viable future.
          </p>
        </div>
      </div>
    </div>

    <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          title: "Scientific Farming",
          desc: "Applying modern plantation management systems suitable for the Western Ghats ecosystem.",
        },
        {
          title: "Climate Resilience",
          desc: "Building sustainable farming systems capable of handling changing weather patterns.",
        },
        {
          title: "Rural Livelihoods",
          desc: "Generating employment and reducing migration from agricultural communities.",
        },
        {
          title: "Sustainable Growth",
          desc: "Creating long-term value through rehabilitation, nursery infrastructure, and processing.",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="rounded-3xl border border-green-100 bg-white p-6 shadow-lg transition hover:-translate-y-1"
        >
          <div className="mb-4 text-2xl font-bold text-green-700">
            {item.title}
          </div>

          <p className="leading-7 text-gray-700">{item.desc}</p>
        </div>
      ))}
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
                Underutilised plantation plots in the Western Ghat region currently producing 
                only 500–750 kg of dry coffee and 400–600 kg of dry arecanut per acre, 
                with pepper yields as low as 1 kg per creeper — against a rehabilitated 
                potential of 1500–2000 kg Dry coffee, 800–900 kg arecanut, and 3–5 kg pepper
                per creeper under Subhiksha's scientific management.
              </p>

              

              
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
                  "1 Lakh Coffee Plants Per Year",
                  "1 Lakh Arecanut Plants Per Year",
                  "1 Lakh Pepper Plants Per Year",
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
              title: "500 Acres",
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