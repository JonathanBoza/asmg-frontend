import { Banner } from "@/components/home/banner";
import { About } from "@/components/home/about";
import { Directors } from "@/components/home/directors";
import { PurposeHighlights } from "@/components/home/purpose-highlights";

export default function Home() {
  return (
    <main className="w-full">
      <Banner />
      <About />
      <Directors />
      <PurposeHighlights />
    </main>
  );
}
