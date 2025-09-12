"use client";
import About from "@/components/About";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { Spotlights } from "@/components/ui/spotlight";
import Protonmail from "@/components/icons/mail";
import Github from "@/components/icons/github";
import Telegram from "@/components/icons/telegram";
import BlueSky from "@/components/icons/bluesky";
import Link from "next/link";
import { Dock, DockIcon } from "@/components/magicui/dock";
import Socials from "@/components/Socials";

export default function Home() {
  return (
    <div className="min-h-screen dark bg-background overflow-hidden">
      <Spotlights className="hidden md:block" />
      <div className="relative">
        <Nav />

        {/* <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50">
        
          <div className="h-13 min-w-56 px-2 bg-gradient-to-b from-foreground/7 to-background/5 rounded-[20px] outline-1 outline-offset-[-0.50px] outline-temerald-200/20 backdrop-blur-sm inline-flex justify-center items-center gap-5 overflow-hidden text-foreground/60 text-md font-light">
            <div className=" justify-start  transition-colors duration-100 hover:text-temerald-300">
              <Link href={"https://blog.ahmadmtr.dev"}>Blog</Link>
            </div>
            <div className="justify-start transition-colors duration-100 hover:text-temerald-300">
              <Link href={"/resume"}>View Resume</Link>
            </div>
           
          </div>
        </div> */}

        <main className="flex flex-col justify-center items-center isolate">
          <Hero />
          <About />
        </main>
        <Socials />
        {/* Footer */}
      </div>
    </div>
  );
}
