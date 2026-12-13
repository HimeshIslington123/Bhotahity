
const testimonials = [
  {
    name: "Sarah J.",
    image: "/images/customers/sarah.jpg",
    review: "Amazing quality and fast delivery! Viva has become my go-to store for everything.",
  },
  {
    name: "Michael T.",
    image: "/images/customers/michael.jpg",
    review: "Great prices, excellent customer service, and super easy returns. Highly recommend!",
  },
  {
    name: "Priya K.",
    image: "/images/customers/priya.jpg",
    review: "I love the variety they offer. I can find everything in one place. So convenient!",
  },
];

export default function Testimonials() {
  return (
    <section className="viva-container py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#858A82]">
            Real Experiences
          </p>
          <h2 className="viva-heading mt-2 text-3xl">
            Loved By Thousands ♥
          </h2>
        </div>

        <div className="text-sm">
          <span className="font-semibold">4.8/5 Average Rating</span>
          <span className="ml-2 text-[#D9A33E]">★★★★★</span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-xl border border-[#E8E8E2] bg-white p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EDE3] font-semibold text-[#064333]">
                {item.name.charAt(0)}
              </div>

              <div>
                <h3 className="text-sm font-semibold">{item.name}</h3>
                <p className="text-[10px] text-[#668273]">
                  ✓ Verified Customer
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#D9A33E]">★★★★★</p>

            <p className="mt-3 text-xs leading-6 text-[#777D76]">
              "{item.review}"
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
