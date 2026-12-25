
import {
  CalendarDays,
  Users,
  HeartHandshake,
  MapPin,
} from "lucide-react";

const statistics = [
  {
    icon: CalendarDays,
    number: "250+",
    title: "Events Organized",
    description: "Community events created",
  },
  {
    icon: Users,
    number: "1,200+",
    title: "Active Volunteers",
    description: "People working together",
  },
  {
    icon: HeartHandshake,
    number: "5,000+",
    title: "Lives Impacted",
    description: "Making a positive difference",
  },
  {
    icon: MapPin,
    number: "50+",
    title: "Communities Served",
    description: "Building stronger communities",
  },
];

export default function Statistics() {
  return (
    <section className="bg-white dark:bg-[#131312] py-16 px-4">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-green-600 font-semibold uppercase tracking-widest text-sm mb-3">
            Our Community Impact
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Together, We Make a Difference
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Every small action creates a positive change in our community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1c1c1b] p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/30 group-hover:bg-green-600 transition-colors">
                  <Icon
                    size={30}
                    className="text-green-600 group-hover:text-white transition-colors"
                  />
                </div>

                <h3 className="text-3xl font-extrabold text-green-600 dark:text-green-400">
                  {item.number}
                </h3>

                <h4 className="mt-3 text-lg font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
