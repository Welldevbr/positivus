import {
  BrandsCarousel,
  Footer,
  Header,
  Hero,
  LetsMake,
  Services,
} from "@/components";

export default function Home() {
  return (
    <div className="container relative overflow-hidden min-h-screen mx-auto flex flex-col flex-1 items-center">
      <Header />
      <main className="w-full space-y-20 py-24">
        <Hero />
        <BrandsCarousel />
        <Services />
        <LetsMake />
      </main>
      <Footer />
    </div>
  );
}
