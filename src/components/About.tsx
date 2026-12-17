import { Button } from "./ui/button";

const About = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className="max-w-3xl mx-auto my-20 p-4 text-muted-foreground text-lg text-center">
      <div>
        <span>Note: </span>
        <span>
          This Portfolio is Under Construction, you can contact me at:{" "}
          <Button variant={"link"} className="p-0 m-0 align-baseline underline" asChild>
            <a href="mailto:ahmadmtr@protonmail.com">ahmadmtr@protonmail.com</a>
          </Button>
        </span>
      </div>
      <div>
        <span>Old Portfolio: </span>
        <span>
          <Button variant={"link"} className="p-0 m-0 align-baseline underline" asChild>
            <a href="https://v1.ahmadmtr.dev">v1.ahmadmtr.dev</a>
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
