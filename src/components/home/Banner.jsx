
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://www.intertek.com/contentassets/a586c77e773f44b8807c238c23ea1431/winter-clothes-and-bankets-donation-header.jpg)",
        }}
      />

      {/* Green overlay */}
      <div className="absolute inset-0 -z-10 bg-emerald-950/70" />

      <div className="mx-auto flex min-h-[480px] max-w-7xl items-center justify-center px-4 py-16 text-center sm:min-h-[560px] sm:px-6 sm:py-20 lg:min-h-[640px] lg:px-8">
        <div className="flex max-w-2xl flex-col items-center">
          {/* Tagline */}
          <p className="text-[11px] font-semibold tracking-widest text-white/80 uppercase sm:text-xs">
            Community-Driven Social Development Platform
          </p>

          {/* Heading */}
          <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Together We Serve. Together We Make a Difference.
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-xl text-sm text-white/85 sm:mt-5 sm:text-base lg:text-lg">
            Bring people together to create meaningful change. Discover local
            events, volunteer, and make a difference in your community.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/upcoming-events"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-white/90 sm:w-auto"
            >
              Explore Events
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/dashboard/create-event"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 sm:w-auto"
            >
              <HeartHandshake size={16} />
              Create Event
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
