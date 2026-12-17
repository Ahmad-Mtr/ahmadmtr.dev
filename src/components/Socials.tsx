import Github from "@/components/icons/github";
import Xing from "@/components/icons/xing";
import BlueSky from "@/components/icons/bluesky";

const Socials = () => {
  return (
    <nav aria-label="Social links" className="fixed bottom-6 right-0.5 md:right-1.5 z-50">
      <div className="flex flex-col items-center justify-center text-foreground/80 md:gap-2">
        <a href="https://github.com/Ahmad-Mtr" aria-label="GitHub" className="p-1.5">
          <Github aria-hidden="true" className="size-4 transition-[translate,color] duration-(--duration-medium) ease-(--ease-bounce-strong) hover:-translate-y-1 hover:text-temerald-300 hover:duration-(--duration-fast) hover:ease-(--ease-smooth-out) motion-reduce:transition-none" />
        </a>
        <a href="https://bsky.app/profile/ahmadmtr.dev" aria-label="Bluesky" className="p-1.5">
          <BlueSky aria-hidden="true" className="size-4 transition-[translate,color] duration-(--duration-medium) ease-(--ease-bounce-strong) hover:-translate-y-1 hover:text-temerald-300 hover:duration-(--duration-fast) hover:ease-(--ease-smooth-out) motion-reduce:transition-none" />
        </a>
        <a href="https://www.xing.com/profile/Ahmad_Mahmoud060108" aria-label="Xing" className="p-1.5">
          <Xing aria-hidden="true" className="size-4 transition-[translate,color] duration-(--duration-medium) ease-(--ease-bounce-strong) hover:-translate-y-1 hover:text-temerald-300 hover:duration-(--duration-fast) hover:ease-(--ease-smooth-out) motion-reduce:transition-none" />
        </a>
        <svg width="1" height="60" viewBox="0 0 1 60" className="mt-1.5 stroke-foreground/30" aria-hidden="true">
          <line x1="0.5" y1="0" x2="0.5" y2="60" strokeWidth="1" />
        </svg>
      </div>
    </nav>
  );
};

export default Socials;
