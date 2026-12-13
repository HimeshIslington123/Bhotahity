
import Link from "next/link";

export const metadata = {
  title: "Contact Us | VIVA – We're Here to Help",
  description:
    "Get in touch with VIVA. Contact our customer support team for product enquiries, orders, shipping, returns, or general assistance. We're happy to help.",
  keywords: [
    "Contact VIVA",
    "VIVA customer support",
    "online shopping support",
    "customer service",
    "contact us",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | VIVA",
    description:
      "Have a question? Contact the VIVA team. We're always happy to help.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-[#F8F8F5] text-[#18251F]">

      {/* Hero */}
      <section className="bg-[#06382D] px-6 py-20 text-center md:py-28">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#C9DCC6]">
          Get in Touch
        </p>

        <h1 className="font-serif text-4xl text-white md:text-6xl">
          We'd Love to Hear From You
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
          Have a question about a product, your order, or our services?
          Our friendly customer support team is here to help you.
          Get in touch and we'll be happy to assist.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">

        {/* Contact Information */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#668273]">
            Contact Information
          </p>

          <h2 className="mt-3 font-serif text-3xl md:text-4xl">
            Let's Start a Conversation
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500">
            Whether you need help choosing the right product, tracking
            an order, or understanding our services, we're always
            ready to assist.
          </p>

          <div className="mt-10 space-y-8">

            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E6EEE3] text-[#06382D]">
                ✉
              </div>
              <div>
                <h3 className="font-semibold">Email Us</h3>
                <p className="mt-1 text-sm text-gray-500">
                  For general enquiries and support.
                </p>
                <a
                  href="mailto:support@vivastore.com"
                  className="mt-2 inline-block text-sm font-medium text-[#174C3B] hover:underline"
                >
                  support@vivastore.com
                </a>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E6EEE3] text-[#06382D]">
                ☎
              </div>
              <div>
                <h3 className="font-semibold">Call Us</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Speak directly with our support team.
                </p>
                <a
                  href="tel:+9779800000000"
                  className="mt-2 inline-block text-sm font-medium text-[#174C3B] hover:underline"
                >
                  +977 9800000000
                </a>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E6EEE3] text-[#06382D]">
                ⌖
              </div>
              <div>
                <h3 className="font-semibold">Our Location</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Visit our store.
                </p>
                <p className="mt-2 text-sm font-medium text-[#174C3B]">
                  Kathmandu, Nepal
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E6EEE3] text-[#06382D]">
                ◷
              </div>
              <div>
                <h3 className="font-semibold">Business Hours</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Sunday – Friday
                </p>
                <p className="mt-2 text-sm font-medium text-[#174C3B]">
                  9:00 AM – 6:00 PM
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-[#E8EAE3] bg-white p-7 shadow-sm md:p-10">

          <h2 className="font-serif text-3xl">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Fill out the form below and our team will get back to you.
          </p>

          <form
            action="/api/contact"
            method="POST"
            className="mt-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                autoComplete="name"
                className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#174C3B]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#174C3B]"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="How can we help?"
                required
                className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#174C3B]"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
                className="w-full resize-none rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#174C3B]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#06382D] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#174C3B]"
            >
              Send Message →
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#668273]">
            Help Centre
          </p>

          <h2 className="mt-3 font-serif text-3xl md:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-4">

          <details className="rounded-xl border border-gray-200 bg-white p-6">
            <summary className="cursor-pointer text-sm font-semibold">
              How can I track my order?
            </summary>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              Visit our Track Order page and enter your order ID to
              check the latest delivery status.
            </p>
          </details>

          <details className="rounded-xl border border-gray-200 bg-white p-6">
            <summary className="cursor-pointer text-sm font-semibold">
              What is your return policy?
            </summary>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              We offer a 30-day return policy on eligible products.
              Please contact our support team for assistance.
            </p>
          </details>

          <details className="rounded-xl border border-gray-200 bg-white p-6">
            <summary className="cursor-pointer text-sm font-semibold">
              How can I contact customer support?
            </summary>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              You can reach us through email, phone, or the contact
              form on this page.
            </p>
          </details>

        </div>
      </section>

    </main>
  );
}
