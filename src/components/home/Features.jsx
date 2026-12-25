
import {
  CalendarPlus,
  Users,
  CalendarCheck,
  Settings,
} from "lucide-react";

const features = [
  {
    icon: CalendarPlus,
    title: "Create Social Events",
    description:
      "Create social development events and bring people together to make a positive difference in your community.",
  },
  {
    icon: Users,
    title: "Join Community Events",
    description:
      "Discover upcoming social events and join hands with others to support people in need.",
  },
  {
    icon: CalendarCheck,
    title: "Track Joined Events",
    description:
      "Keep track of all the events you have joined and stay updated with their schedules.",
  },
  {
    icon: Settings,
    title: "Manage Your Events",
    description:
      "Easily manage the events you create by updating event information or deleting events.",
  },
];

const Features = () => {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest">
            What We Offer
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Make a Difference Together
          </h2>

          <p className="mt-4 text-base leading-7">
            Everything you need to organize, join, and manage social
            development events in your community.
          </p>
        </div>

        {/* Features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Icon */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <Icon size={28} />
                </div>

                <h3 className="mb-3 text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
