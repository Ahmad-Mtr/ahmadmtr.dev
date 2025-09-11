"use client";
import { motion } from "motion/react";
import Link from "next/link";
import React from "react";
import Logo from "./Logo";

const Nav = () => {
  return (
    <div className="fixed top-0 z-50 py-3 px-4 md:px-8 w-full ">
      <Link href="/">
        <span className="relative inline-block">
          
          <motion.span
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 font-medium text-lg md:text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-temerald-300 inline-flex items-center gap-x-2"
          >
            <Logo />

          </motion.span>
        </span>
      </Link>
    </div>
  );
};

export default Nav;
