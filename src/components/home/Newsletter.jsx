
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid items-center gap-10 rounded-3xl bg-[#0c4a47] px-6 py-12 md:grid-cols-2 md:px-14 md:py-16">
        {/* Left side */}
        <div>
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Stay Connected, Make a Difference
          </h2>

          <p className="mt-4 max-w-md text-base text-white/80">
            Subscribe to our newsletter for the latest community events,
            volunteer opportunities, and inspiring stories. Be part of the
            change!
          </p>
        </div>

        {/* Right side */}
        <div className="md:mx-auto md:w-full md:max-w-md">
          <p className="mb-3 text-sm text-white">
            Join Our Community
          </p>

          <div className="flex items-center rounded-xl bg-white/10 p-1.5">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="h-10 flex-1 border-0 bg-transparent px-3 text-white shadow-none placeholder:text-white/70 focus-visible:ring-0"
            />

            <Button
              type="button"
              className="h-10 rounded-lg bg-[#cdee94] px-6 font-semibold text-[#0c4a47] hover:bg-[#bfe27f]"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
