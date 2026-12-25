
const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
    alt: "Volunteers helping people",
    title: "Helping People",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800",
    alt: "Children receiving support",
    title: "Supporting Children",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800",
    alt: "Community food distribution",
    title: "Food Distribution",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800",
    alt: "Community volunteering",
    title: "Community Service",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=800",
    alt: "People working together",
    title: "Working Together",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
    alt: "Volunteers making a difference",
    title: "Making a Difference",
  },
];

export default function Gallery() {
  return (
    <section className="bg-background px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-600">
            Our Activities
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Moments of Kindness
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Together, we can make a positive difference in our community.
            Explore some moments from our social development activities.
          </p>
        </div>

        {/* Gallery Images */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-5">
                <h3 className="text-xl font-semibold text-white">
                  {image.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
