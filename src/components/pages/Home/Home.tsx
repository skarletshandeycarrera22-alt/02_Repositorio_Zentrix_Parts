import Hero from "@/components/landing/Hero/Hero";
import Brands from "@/components/landing/Brands/Brands";
import Categories from "@/components/landing/Categories/Categories";
import Benefits from "@/components/landing/Benefits/Benefits";
import HowToBuy from "@/components/landing/HowToBuy/HowToBuy";

function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <Categories />
      <Benefits />
      <HowToBuy />
    </>
  );
}

export default Home;