import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";

const About = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className="max-w-3xl mx-auto my-20 p-4 text-muted-foreground text-lg text-center">
      <div className="">
        <label>Note: </label>
        <span>
          This Portfolio is Under Construction, you can contact me at:{" "}
          <Button variant={"link"} className="p-0 m-0 align-baseline">
            <Link href={"mailto:ahmadmtr@protonmail.com"}>
              ahmadmtr@protonmail.com
            </Link>
          </Button>
        </span>
      </div>
      <div className="">
        <label>Old Portfolio: </label>
        <span>
          <Button variant={"link"} className="p-0 m-0 align-baseline">
            <Link href={"https://v1.ahmadmtr.dev"}>v1.ahmadmtr.dev</Link>
          </Button>
        </span>
      </div>

      <div className="text-sm text-center mt-2">
        <span>© {currentYear} AhmadMtr. All rights reserved.</span>
      </div>
    </div>
  );
};

export default About;
