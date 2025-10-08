"use client";
import { motion } from "motion/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Logo from "./Logo";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = window.innerHeight * 0.99;
      setIsScrolled(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 z-50 py-3 px-4 md:px-8 w-full transition-all duration-300 flex items-center justify-between"
      animate={{
        backgroundColor: isScrolled
          ? "rgba(255, 255, 255, 0.1)"
          : "rgba(255, 255, 255, 0)",
        backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <Link href="/">
        <motion.span
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-10 font-semibold text-lg md:text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-temerald-300 inline-flex justify-center gap-x-2"
        >
          <Logo /> AhmadMtr
        </motion.span>
      </Link>

      <nav className="hidden md:inline-flex h-11 min-w-72 px-2 bg-gradient-to-t from-foreground/7 to-background/5 rounded-lg outline-1 outline-offset-[-0.50px] outline-foreground/10 backdrop-filter backdrop-blur-sm justify-center items-center gap-6 overflow-hidden text-foreground/60  font-normal">
        <div className=" justify-start  transition-colors duration-100 hover:text-temerald-300 hover:underline">
          <Link href={"#contact"}>Contact</Link>
        </div>
        <div className=" justify-start  transition-colors duration-100 hover:text-temerald-300 hover:underline">
          <Link href={"https://blog.ahmadmtr.dev"}>Blog</Link>
        </div>
        <div className="justify-start transition-colors duration-100 hover:text-temerald-300 hover:underline">
          <Link href={"/resume.pdf"}>View Resume</Link>
        </div>
        {/* <div className="justify-start  text-xl font-light ">TUI</div> */}
        {/* <div className="justify-start  text-xl font-light ">Portfolio V1</div> */}
      </nav>
    </motion.div>
  );
};

export default Nav;
