import React from "react";
import Github from "@/components/icons/github";
import Telegram from "@/components/icons/telegram";
import BlueSky from "@/components/icons/bluesky";
import Link from "next/link";
// import Protonmail from "@/components/icons/mail";
const Socials = () => {
  return (
    <div className="fixed bottom-6 right-2 md:right-3 z-50">
      <div className="flex flex-col items-center justify-center text-foreground/80 gap-3 md:gap-5 ">
        {/* <Protonmail className="w-4" /> */}
        <Link href={"https://github.com/Ahmad-Mtr"}>
          <Github className="size-4  transition-transform duration-300 transform hover:-translate-y-1  hover:text-temerald-300" />
        </Link>

        <Link href={"https://bsky.app/profile/ahmadmtr.dev"}>
          <BlueSky className="size-4  transition-transform duration-300 transform hover:-translate-y-1  hover:text-temerald-300" />
        </Link>
        <Link href={"https://t.me/AhmadMtr"}>
          <Telegram className="size-4  transition-transform duration-300 transform hover:-translate-y-1  hover:text-temerald-300" />
        </Link>
        <svg
          width="1"
          height="60"
          viewBox="0 0 1 60"
          className="stroke-foreground/30"
          aria-hidden="true"
        >
          <line x1="0.5" y1="0" x2="0.5" y2="60" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
};

export default Socials;
