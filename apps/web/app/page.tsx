import Link from "next/link";
import FadeIn from "@/components/shared/FadeIn";
import BecomeChefLink from "@/components/shared/BecomeChefLink";
import { color } from "framer-motion";
import Image from "next/image";

// Redesigned landing page — "Artisanal Hearth" editorial system (Literata +
// DM Sans, warm earth-tone palette, pill buttons, painterly-flat imagery).
// Colors/type live under the `warm-*` / `font-literata` / `font-dmsans`
// Tailwind tokens added specifically for this page so the rest of the app is
// untouched.

export default function LandingPage() {
  return (
    <main className="font-dmsans text-warm-onSurface bg-warm-surface">
      <Nav />
      <Hero />
      <FeatureRow />
      <Walkthrough />
      <AiSection />
      <PricingStrip />
      <Mission />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 w-full z-50 bg-warm-surface/80 backdrop-blur-md shadow-[0_12px_12px_-12px_rgba(35,26,17,0.04)]">
      <div className="flex justify-between items-center h-20 px-5 md:px-16 max-w-[1280px] mx-auto">
        <Link href="/" className="font-literata font-bold text-warm-primary text-2xl">
          SolBites
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/discover" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors text-sm">
            Explore
          </Link>
          <Link href="/subscriptions/configure/parameters" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors text-sm">
            Subscriptions
          </Link>
          <BecomeChefLink className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors text-sm">
            Become a Chef
          </BecomeChefLink>
          <Link href="/chef-dashboard/forecast" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors text-sm">
            AI Features
          </Link>
        </div>
        <Link
          href="/sign-up"
          className="bg-warm-secondaryFixed text-warm-onSecondaryFixed font-medium text-sm px-6 py-3 rounded-full hover:opacity-90 hover:scale-[1.02] transition-all"
        >
          Sign Up
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-24 md:pb-[120px] px-5 md:px-16 max-w-[1280px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 items-center">
        <FadeIn className="space-y-8">
          <h1 className="font-literata font-bold text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.02em] text-warm-onSurface">
            Healthy Home-Cooked Meals,{" "}
            <span className="text-warm-secondary">Right Around the Corner.</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-warm-onSurfaceVariant max-w-lg">
            Authentic meals prepared with love by talented neighbors in your community. Nourish
            yourself while supporting local food creators.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/discover"
              className="bg-warm-secondary text-white font-medium text-sm px-8 py-4 rounded-full shadow-md hover:scale-[1.02] transition-transform text-center"
            >
              Find Local Chefs
            </Link>
            <Link
              href="/subscriptions/configure/parameters"
              className="border border-warm-onSurface text-warm-onSurface font-medium text-sm px-8 py-4 rounded-full hover:bg-warm-surfaceContainerHighest transition-colors text-center"
            >
              View Menu Plans
            </Link>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {chefAvatars.map((src, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-warm-surface overflow-hidden bg-warm-surfaceContainer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm text-warm-onSurfaceVariant">
              Joined by <span className="text-warm-primary font-bold">Home Chefs</span> in your
              neighborhood
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="rounded-[32px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Images/outdoor_feast.png"
            alt="A community sharing a home-cooked meal outdoors"
            className="w-full h-auto aspect-[4/3] object-cover"
          />
        </FadeIn>
      </div>
    </section>
  );
}

const chefAvatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCUyqOsWNO3_KZdC9DHoki96qft8sqONOgc_n_-RomSvYzFrgSjJM2oqTKA0JeXkqm_EvixKsDIgwlR4Yb5l9IhysN-w5Oi7YCrlT4tprkJFIAjaA1AI4qSY29VYrT-ehrfU2VoAbg9qBmJGno3I5tKGeidrrCnZdG5IqP8CdDurldN2W2bQYH9pLUKVVOWOcHJEe05KF6clAZ3sqSpMVZALTFVelWB7xnclo8bFfrbxyDPw0lnw6c",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCi2sk0runElR0HI6NzNc2WVNK-LiX-xbObFoRCFzXT1Wp2ACEPEX5RG2_C7FVk8ZFkuKFYUr_wuzIA_gFWVViyOpyAEDswjHNcofrk0mjlyutQaS6cdYmWWKC3KwMVpSieO3_INRFxbSQ06eFN5LIsWsQ8grBKlcuMK39uYR7eBKhY3qebbflFKXVJ_rJyPExbRKWo5oZ38L1-HeJYamKONUlz99NRKFOc28U0w9pA1oAS8yYVasw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBWh6TE9huGXj_YvLJPsX7Ubo--zZ7_Ror6fvD7hoF3nmshWV3GjyICr9KP3nn_eMSkfGUn8WK4Y1vflCvPI6g_CF5VhGHgHctZShyGITFXv3KY71tcVs9o3ciN11w-1a9B8b-WFLmctxQEd8MaaiNwjV0AnyTvYdAjvMyEMHPItloosB9vHySnPUigG0vOORjHmXLxDbzyDZxjn22kgl1c9vrfbhmoSeqwP_slahSDwNxSZkULCgM",
];

function FeatureRow() {
  const features = [
    {
      title: "Authentic Taste",
      body: "Traditional recipes passed down through generations, made with fresh, locally sourced ingredients.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDwwL7Wd0aWVVC77SIDXHli8-txHKNDwUwQGkZfQzgEs9uq4w3QHDGH32i5eb6-NgGddF-Jgku53pMwVtgptIjXqz9FdNZoayUfMQoLcU4Uad93wNGof9BMZrOtvtToaVrxSYzU825_UoSKIWL6HQJnbFqFKj_MAdH8OyQIcNN6EnbQqAUXAaAe-VeheOxH_h73E4RX6tF6fyNu409PMbeAcVKFBlwZjHDSXn90KjTDJEn7KrxOd8",
    },
    {
      title: "Simple Ordering",
      body: "Seamlessly browse daily menus and schedule your subscriptions with just a few taps.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1AmlYyENPQyFADeHJBp-9VGM2neQ8WIQsdOMt-RF9eCqLQSoStCThrufExfH1xYlg_Th8zsrvmJF_xp_PqaG6yOF-zf7yY3nYwfJqawHmNNtBdq_mjjE1Adh3M2ET8ngAZjIpt4YQ0DYg772CN3ta3ruoGWRAvIYkbmjLoSkh5oKuXX8RsjtE475_ZHGjzmADlalKzYZbooNIa3ypB9OItLB0xY7Mg2hrzW0VnSDu3u3TpsIvVL8",
    },
    {
      title: "Verified Kitchens",
      body: "Every kitchen is FSSAI certified and personally vetted to ensure the highest hygiene standards.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdo0auXOiboB3i1KntA2tKouINelaB7eXOQca8UZ_NTsjV-gsNEPyIzC5yul7X8xXJC6W0aGi3N86jRnCKgWhAUY18YVaRZEDNkMM-aaJ8FMI-xqrDtfVa1xdv-UanBesR2AxBO6ytslF9VyC4zCQBVNgy_HxtVZCNyprpvxVxnUBvjfKGsDHnuR19zKswNz5BDQZ10peCRek88Hv7fUYGnnqm5gJ_8PmrfZnqNVSfGQSVdvDc_B4",
    },
  ];

  return (
    <section className="py-16 md:py-[120px] px-5 md:px-16 bg-warm-surfaceContainerLow">
      <FadeIn className="max-w-[1280px] mx-auto text-center mb-16">
        <h2 className="font-literata font-bold text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.02em] text-warm-onSurface">
          Comfort in every bite
        </h2>
      </FadeIn>
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <FadeIn key={f.title} delay={i * 0.1}>
            <div className="p-10 rounded-[32px] hover:scale-[1.02] transition-transform duration-300 text-center bg-warm-backgroundCream h-full">
              <div className="mb-6 mx-auto overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.img} alt={f.title} className="w-full h-auto object-cover" />
              </div>
              <h3 className="font-literata font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-warm-onSurfaceVariant text-sm">{f.body}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Walkthrough() {
  const steps = [
    {
      n: "1",
      title: "Discover",
      body: "Explore home kitchens in your 3-5km radius. Filter by cuisine, dietary needs, or chef ratings.",
    },
    {
      n: "2",
      title: "Subscribe",
      body: "Set your preferences for the week. Skip days, change meals, or manage family plans with ease.",
    },
    {
      n: "3",
      title: "Enjoy",
      body: "Get warm, fresh meals delivered to your doorstep. Hot, healthy, and high-fives all around.",
    },
  ];

  return (
    <section className="py-16 md:py-[120px] px-5 md:px-16 bg-warm-surface">
      <FadeIn className="max-w-[1280px] mx-auto text-center mb-16">
        <h2 className="font-literata font-semibold text-2xl md:text-[32px] md:leading-[40px] mb-4">
          Your Daily Dose of Home Comfort
        </h2>
        <p className="text-warm-onSurfaceVariant max-w-xl mx-auto">
          Three simple steps to transition from takeaway guilt to home-cooked nourishment.
        </p>
<div className="relative overflow-hidden rounded-3xl">
  <img
    src="/Images/UserPath.png"
    alt="Roadmap"
    className="w-full h-auto"
  />

  <div
    className="absolute inset-0 pointer-events-none"
    style={{
      background:
        "radial-gradient(circle, transparent 60%, #FAF7F2 100%)",
    }}
  />
</div>
      </FadeIn>
      <FadeIn delay={0.1} className="max-w-[1280px] mx-auto">
        <div className="rounded-[40px] bg-warm-surfaceContainerLow p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.n} className="text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-warm-primary text-white font-literata font-semibold mb-4">
                  {step.n}
                </span>
                <h4 className="font-literata font-semibold text-xl text-warm-primary mb-2">
                  {step.title}
                </h4>
                <p className="text-warm-onSurfaceVariant">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function AiSection() {
  const chips = [
    { icon: <SparkleIcon />, label: "Smart Inventory" },
    { icon: <ClockIcon />, label: "Dynamic Scheduling" },
    { icon: <TrendingUpIcon />, label: "Demand Prediction" },
    { icon: <ReceiptIcon />, label: "Auto-Invoicing" },
  ];

  return (
    <section className="py-16 md:py-[120px] px-5 md:px-16 max-w-[1280px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[120px] items-center">
        <FadeIn className="relative rounded-[40px] overflow-hidden bg-warm-surfaceContainer shadow-sm border border-warm-outline/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApZvU67eUP4ZB41ySkcfVGu5ZJOVW4auYE4ZJh55ZbpSeyNJxXEVVfCqoziyWNztGcLnDZv3diCdUOVPAHqYccv7sL5fKVKrPBR5D-6eXyGUB4N2SGbrX4QENlCAVyGC3VaS3OTrmq8440JQNSpIWw-1ooJS9-P3L-4i5h9dfLtbIDXstwQ8EQNgEzXSVUO0c_TITH03lLM9aHNlZDXYG3OFhEoMjzTE0xOeDStEshMX6VUF4xAZM3Ej_pLTVT4vNnqnSv9bzZAT5x"
            alt="A home chef assisted by an AI planning tool"
            className="w-full h-auto"
          />
        </FadeIn>
        <FadeIn delay={0.15}>
          <span className="text-warm-secondary font-medium text-xs uppercase tracking-widest mb-4 block">
            SolBites Assist
          </span>
          <h2 className="font-literata font-semibold text-2xl md:text-[32px] md:leading-[40px] mb-6">
            Every Chef Gets a Virtual Manager
          </h2>
          <p className="text-lg text-warm-onSurfaceVariant mb-10">
            Our proprietary AI helps local chefs manage their business so they can focus on what
            they do best: cooking delicious meals. From predictive inventory to smart scheduling,
            we&apos;ve got the back-end covered.
          </p>
          <div className="flex flex-wrap gap-3">
            {chips.map((chip) => (
              <span
                key={chip.label}
                className="bg-warm-surfaceContainerHighest px-6 py-3 rounded-full text-sm font-medium flex items-center gap-2"
              >
                <span className="text-warm-secondary">{chip.icon}</span>
                {chip.label}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function PricingStrip() {
  const items = [
    { icon: <ReceiptIcon />, label: "Under ₹100 per meal" },
    { icon: <TruckIcon />, label: "Free pickup options" },
    { icon: <EyeIcon />, label: "Transparent fees" },
    { icon: <PinIcon />, label: "Hyper-local 3-5km radius" },
  ];

  return (
    <section className="bg-warm-primary text-white py-12">
      <div className="px-5 md:px-16 max-w-[1280px] mx-auto flex flex-wrap justify-center md:justify-between gap-8 md:gap-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <span className="text-warm-secondaryFixed">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="relative py-32 overflow-hidden">
     <div className="absolute inset-0 z-0">
  <Image
    src="/Images/outdoor_feast2.png"
    alt="Community meal"
    fill
    priority
    quality={100}
    className="object-cover"
  />
</div>
      <FadeIn className="relative z-10 px-5 md:px-16 max-w-[1280px] mx-auto text-left text-black">
        <h2 className="font-literata font-bold text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.02em] mb-8">
          More Than Just a Meal
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mb-12 opacity-90" >
          We are building an ecosystem where 85% of our revenue goes directly to women
          entrepreneurs, fostering financial independence while keeping local traditions alive.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-[32px] border border-white/20">
            <div className="text-4xl font-literata font-bold text-orange-500 mb-2">
              450+
            </div>
            <p className="text-sm font-medium">Women Entrepreneurs empowered</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-[32px] border border-white/20">
            <div className="text-4xl font-literata font-bold text-orange-500 mb-2">
              95%
            </div>
            <p className="text-sm font-medium">Ingredients locally sourced</p>
          </div>
        </div>
        <BecomeChefLink className="inline-block bg-warm-secondary text-white font-medium text-sm px-10 py-5 rounded-full hover:scale-105 transition-transform shadow-xl">
          Become a Chef
        </BecomeChefLink>
      </FadeIn>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      quote:
        "Since subscribing to SolBites, I've finally stopped eating junk food at work. The meals from Chef Maria taste exactly like home.",
      name: "Ananya K.",
      role: "Subscriber",
    },
    {
      quote:
        "SolBites allowed me to turn my passion for cooking into a sustainable business. I can manage everything from my phone!",
      name: "Chef Rajesh",
      role: "Community Chef",
    },
    {
      quote:
        "The variety is incredible. One day it's South Indian, the next it's authentic Kashmiri. My family loves it.",
      name: "Vikram S.",
      role: "Subscriber",
    },
  ];

  return (
    <section className="py-16 md:py-[120px] px-5 md:px-16 max-w-[1280px] mx-auto">
      <FadeIn className="text-center mb-16">
        <span className="text-warm-secondary font-medium text-xs uppercase tracking-widest mb-4 block">
          Stories
        </span>
        <h2 className="font-literata font-semibold text-2xl md:text-[32px] md:leading-[40px]">
          Trusted by the Community
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div className="bg-warm-surfaceContainerLow p-10 rounded-[40px] border border-warm-outline/5 h-full">
              <div className="flex gap-1 text-warm-secondary mb-6">
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon key={s} />
                ))}
              </div>
              <p className="text-lg italic mb-8">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-xs text-warm-onSurfaceVariant uppercase">{t.role}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "How do you ensure hygiene?",
      a: "Every chef on SolBites is FSSAI certified and undergoes a mandatory 24-point kitchen inspection. We conduct regular surprise checks to maintain the highest safety standards.",
    },
    {
      q: "How does delivery work?",
      a: "We have a dedicated hyper-local delivery fleet that ensures your food reaches you warm and within 30-45 minutes of preparation. You can also choose 'Self Pickup' to meet your chef and save on delivery fees.",
    },
    {
      q: "Can I pause my subscription?",
      a: "Yes! Our flexible subscription model allows you to pause or skip meals with just a single tap in the app, up to 24 hours before delivery.",
    },
    {
      q: "How do I apply as a chef?",
      a: 'Simply click the "Become a Chef" button in our header, fill out the basic profile, and our onboarding team will reach out within 48 hours to schedule a kitchen visit and tasting session.',
    },
  ];

  return (
    <section className="py-16 md:py-[120px] px-5 md:px-16 max-w-3xl mx-auto">
      <h2 className="font-literata font-semibold text-2xl md:text-[32px] md:leading-[40px] text-center mb-12">
        Common Inquiries
      </h2>
      <div className="space-y-4">
        {items.map((item) => (
          <details
            key={item.q}
            className="group bg-warm-surfaceContainerLow rounded-3xl border border-warm-outline/5 overflow-hidden"
          >
            <summary className="flex justify-between items-center gap-4 p-8 cursor-pointer hover:bg-warm-surfaceContainerHigh transition-colors list-none">
              <span className="font-literata font-semibold text-lg">{item.q}</span>
              <span className="shrink-0 group-open:rotate-180 transition-transform">
                <ChevronDownIcon />
              </span>
            </summary>
            <div className="px-8 pb-8 text-warm-onSurfaceVariant">{item.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-16 md:py-[120px] px-5">
      <FadeIn className="max-w-[1280px] mx-auto bg-warm-secondary rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full flex items-center justify-center bg-warm-backgroundCream">
              <BowlIcon />
            </div>
          </div>
          <h2 className="font-literata font-bold text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] tracking-[-0.02em] mb-4 text-white">
            Ready to taste the magic of your neighborhood?
          </h2>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            Join thousands of foodies who have traded mass-produced food for authentic
            home-cooked soul.
          </p>
          <Link
            href="/discover"
            className="inline-block bg-white text-warm-primary font-bold text-sm px-12 py-5 rounded-full hover:scale-105 transition-transform shadow-lg"
          >
            Explore Your Neighborhood
          </Link>
        </div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-warm-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-warm-primary/10 rounded-full blur-3xl" />
      </FadeIn>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative rounded-t-[40px] pt-16 md:pt-[120px] pb-12 px-5 md:px-16 bg-warm-surfaceContainer overflow-hidden">
      <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-6 gap-6 mb-20">
        <div className="md:col-span-2">
          <Link href="/" className="font-literata font-bold text-2xl block mb-4 text-warm-primary">
            SolBites
          </Link>
          <p className="max-w-xs mb-8 text-warm-onSurfaceVariant">
            Nourishing neighbors, one kitchen at a time. Empowering local food creators across the
            country.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-warm-onSurface">Company</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Our Mission
              </Link>
            </li>
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Blog
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-warm-onSurface">Legal</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="/" className="text-warm-onSurfaceVariant hover:text-warm-secondary transition-colors">
                Refunds
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="font-bold mb-6 text-warm-onSurface">Join Our Newsletter</h4>
          <p className="mb-4 text-warm-onSurfaceVariant">
            Get the best neighborhood recipes and chef stories in your inbox.
          </p>
          <form className="flex gap-2">
            <input
              className="bg-white border border-warm-outline/10 rounded-full px-6 py-3 w-full focus:ring-2 focus:ring-warm-secondary transition-shadow text-sm"
              placeholder="Email address"
              type="email"
            />
            <button
              type="submit"
              className="bg-warm-primary text-white p-3 rounded-full hover:scale-105 transition-transform flex items-center justify-center shrink-0"
              aria-label="Subscribe"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto pt-8 border-t border-warm-outline/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-warm-onSurfaceVariant">
        <p>© {new Date().getFullYear()} SolBites. Nourishing neighbors, one kitchen at a time.</p>
        <span>Made with love for the community</span>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------------- */
/* Small inline icons — kept dependency-free instead of pulling in an icon */
/* font/library just for a handful of glyphs on this page.                 */
/* ---------------------------------------------------------------------- */

function iconProps(size = 20) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}

function SparkleIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

function TrendingUpIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg {...iconProps(18)} aria-hidden="true">
      <path d="M12 21s7-6.5 7-11a7 7 0 10-14 0c0 4.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg {...iconProps(20)} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function BowlIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#994600" strokeWidth={1.8} aria-hidden="true">
      <path d="M3 12h18a9 9 0 01-18 0z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 12c0-2 1.5-6 4-6M16 12c0-1.5-.8-4-2.2-5.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}
