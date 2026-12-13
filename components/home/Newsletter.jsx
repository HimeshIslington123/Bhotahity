
import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="viva-container py-8">
      <div className="flex flex-col items-center gap-7 rounded-2xl bg-[#064333] px-7 py-10 text-white md:flex-row md:justify-between md:px-12">

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-[#064333]">
            <Mail size={30} strokeWidth={1.4} />
          </div>

          <div>
            <h2 className="viva-heading text-2xl">
              Stay in the Loop
            </h2>
            <p className="mt-2 max-w-sm text-xs leading-6 text-white/70">
              Get exclusive deals, new arrivals and style inspiration
              straight to your inbox.
            </p>
          </div>
        </div>

        <form action="/api/newsletter" method="POST" className="w-full max-w-md">
          <div className="flex rounded-full bg-white p-1">
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
              className="min-w-0 flex-1 rounded-full px-4 text-xs text-[#202923] outline-none"
            />

            <button
              type="submit"
              className="rounded-full bg-[#E5EDE3] px-5 py-3 text-xs font-semibold text-[#064333] transition hover:bg-white"
            >
              Subscribe
            </button>
          </div>

          <p className="mt-3 text-[10px] text-white/60">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </form>
      </div>
    </section>
  );
}
