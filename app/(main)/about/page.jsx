
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Leaf,
  Star,
} from "lucide-react";

export const metadata = {
  title: "About Us | VIVA – Live Better",
  description:
    "Discover VIVA, your destination for quality products across electronics, fashion, beauty, home and lifestyle. Learn about our mission, values and commitment to better shopping.",
  keywords: [
    "About VIVA",
    "VIVA online store",
    "VIVA shopping",
    "quality lifestyle products",
    "online shopping store",
    "electronics and fashion shopping",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About VIVA | Live Better",
    description:
      "Discover the story, mission and values behind VIVA. Quality products for a better everyday.",
    url: "/about",
    siteName: "VIVA",
    type: "website",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "We believe everyday products should offer quality, reliability and value. We aim to make choosing better products easier.",
  },
  {
    icon: Heart,
    title: "Customer Focused",
    description:
      "Your experience matters to us. We strive to make every interaction, from browsing to delivery, simple and enjoyable.",
  },
  {
    icon: Sparkles,
    title: "Everyday Discovery",
    description:
      "From useful essentials to exciting new finds, we bring different categories together in one convenient shopping destination.",
  },
  {
    icon: Leaf,
    title: "Thoughtful Shopping",
    description:
      "We believe in making shopping more thoughtful by helping customers discover products that fit their needs and lifestyle.",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Convenient Shopping",
    description: "Explore multiple categories in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Experience",
    description: "A shopping experience built around trust.",
  },
  {
    icon: Heart,
    title: "Customer Care",
    description: "Support when you need assistance.",
  },
  {
    icon: Star,
    title: "Great Value",
    description: "Discover quality products at great prices.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F7F6F2] text-[#202923]">

      {/* Breadcrumb */}
      <div className="viva-container pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[#777D76]"
        >
          <Link href="/" className="hover:text-[#064333]">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-[#064333]">
            About Us
          </span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="viva-container pt-7">
        <div className="relative flex min-h-[420px] items-center overflow-hidden rounded-2xl bg-[#E9E8D9] md:min-h-[510px]">

          <Image
            src="/images/about-viva.jpg"
            alt="VIVA lifestyle collection and everyday essentials"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#F1EBDC] via-[#F1EBDC]/95 to-transparent md:w-[70%]" />

          <div className="relative z-10 max-w-2xl px-7 py-16 md:px-14 lg:px-16">

            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-[#064333]">
              A Little More About Us
            </p>

            <h1 className="viva-heading text-5xl font-bold leading-[1.1] text-[#064333] md:text-7xl">
              More Than
              <br />
              Just Shopping.
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-[#69685C] md:text-base">
              At VIVA, we believe that better living starts with
              better everyday choices. Discover quality products,
              explore new favourites and find everything you need
              to make everyday life a little better.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-7 rounded-lg bg-[#064333] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#033528]"
            >
              Explore Our Collection
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="viva-container py-20 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">

          <div className="relative min-h-[350px] overflow-hidden rounded-2xl bg-[#E5EDE3] md:min-h-[460px]">
            <Image
              src="/images/about-shopping.jpg"
              alt="Thoughtfully selected lifestyle products at VIVA"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#668273]">
              Who We Are
            </p>

            <h2 className="viva-heading mt-4 text-4xl font-bold leading-tight text-[#064333] md:text-5xl">
              Bringing Better
              <br />
              Choices Together.
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#777D76]">
              VIVA is an online shopping destination created to make
              discovering and shopping for everyday products easier.
              We bring together a variety of categories, helping
              customers explore products that match their interests,
              needs and lifestyles.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#777D76]">
              From electronics and fashion to home essentials,
              beauty, sports and more, our goal is to offer a
              convenient place where quality, variety and value
              come together.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#777D76]">
              We are more than a place to shop. We aim to create
              an experience that makes finding your next favourite
              product simple, enjoyable and reliable.
            </p>

            <Link
              href="/categories"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#064333] hover:gap-5"
            >
              Discover Our Categories
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#064333] py-20 text-white md:py-24">
        <div className="viva-container">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B8D0BE]">
              What Drives Us
            </p>

            <h2 className="viva-heading mt-4 text-4xl font-bold md:text-5xl">
              Our Purpose, Our Promise.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/65">
              Everything we do starts with the idea of making
              everyday shopping a better experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-8 md:p-12">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EDE3] text-[#064333]">
                <Sparkles size={27} />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8D0BE]">
                Our Mission
              </p>

              <h3 className="viva-heading mt-4 text-3xl font-bold">
                Making Better Shopping Accessible.
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65">
                Our mission is to bring quality products, variety
                and value together in one convenient shopping
                destination while creating an enjoyable experience
                for every customer.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-8 md:p-12">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EDE3] text-[#064333]">
                <Heart size={27} />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8D0BE]">
                Our Vision
              </p>

              <h3 className="viva-heading mt-4 text-3xl font-bold">
                A Better Way to Live Every Day.
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65">
                Our vision is to become a trusted shopping
                destination where customers can discover products
                they love, shop with confidence and enjoy greater
                convenience in their everyday lives.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="viva-container py-20 md:py-28">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#668273]">
            What Matters to Us
          </p>

          <h2 className="viva-heading mt-4 text-4xl font-bold text-[#064333] md:text-5xl">
            The Values Behind VIVA
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#777D76]">
            The principles that guide the way we serve our
            customers and shape our shopping experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="rounded-2xl border border-[#E8E8E2] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EDE3] text-[#064333]">
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <h3 className="viva-heading mt-7 text-xl font-bold text-[#064333]">
                  {value.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-[#777D76]">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Shopping Experience */}
      <section className="bg-[#EAEDE4] py-20 md:py-24">
        <div className="viva-container">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#668273]">
              The VIVA Experience
            </p>

            <h2 className="viva-heading mt-4 text-4xl font-bold text-[#064333] md:text-5xl">
              Designed Around You.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#777D76]">
              We want every part of your shopping journey to feel
              convenient, simple and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-7 md:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.title} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#064333] shadow-sm">
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-5 text-sm font-semibold text-[#064333]">
                    {benefit.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-[200px] text-xs leading-6 text-[#777D76]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="viva-container py-20">
        <div className="relative overflow-hidden rounded-2xl bg-[#033528] px-7 py-16 text-center md:px-16 md:py-20">

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B8D0BE]">
              Your Everyday, Your Way
            </p>

            <h2 className="viva-heading mt-5 text-4xl font-bold leading-tight text-white md:text-6xl">
              Ready to Discover
              <br />
              Something Better?
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/65">
              Explore our collections and find products that
              make your everyday a little more special.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-4 rounded-lg bg-[#E5EDE3] px-7 py-4 text-sm font-semibold text-[#064333] transition hover:bg-white"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        </div>
      </section>

    </main>
  );
}
