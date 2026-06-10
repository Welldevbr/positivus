import { BrandsCarousel, Header, Hero, Services } from "@/components";

export default function Home() {
  return (
    <div className="container relative mx-auto flex flex-col flex-1 items-center">
      <Header />
      <main className="w-full space-y-20 pt-24">
        <Hero />
        <BrandsCarousel />
        <Services />
      </main>
    </div>
  );
}
