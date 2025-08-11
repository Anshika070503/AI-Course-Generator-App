import { Button } from "@/components/ui/button";
import Image from "next/image";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Features from "./_components/Features";
import CTA from "./_components/CTA";
import Working from "./_components/Working";

export default function Home() {
  return (
    <div>
     {/* Header */}
     <Header/>
     {/* Hero */}
     <Hero/>
     <Features/>
     <Working/>
     <CTA/>
    </div>
  );
}
