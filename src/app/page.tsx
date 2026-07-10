import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { NextEvent } from "@/components/sections/NextEvent";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <NextEvent />
      </main>
    </>
  );
}