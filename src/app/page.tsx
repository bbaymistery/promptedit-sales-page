import { Closing } from "@/widgets/closing";
import { Faq } from "@/widgets/faq";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { HowItWorks } from "@/widgets/how-it-works";
import { Library } from "@/widgets/library";
import { Pricing } from "@/widgets/pricing";
import { Showcase } from "@/widgets/showcase";
import { Testimonials } from "@/widgets/testimonials";

/** Only decides which sections appear and in what order. Each section lives in its own file in src/widgets. */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Showcase />
        <HowItWorks />
        <Pricing />
        <Library />
        <Testimonials />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
