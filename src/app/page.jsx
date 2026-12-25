
import Banner from "@/components/home/Banner";
import Features from "@/components/home/Features";
import Gallery from "@/components/home/Gallery";
import Newsletter from "@/components/home/Newsletter";
import RecentEvents from "@/components/home/RecentEvents";
import Statistics from "@/components/home/Statistics";
export default function HomePage() {
  return (
    <main>
      <Banner />
      <Statistics />
      <Features />
      <RecentEvents />
      <Gallery />
      <Newsletter />
    </main>
  );
}
