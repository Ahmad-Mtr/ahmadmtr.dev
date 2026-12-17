import { useEffect, useRef, useState } from "react";
import { useSearch } from "@tanstack/react-router";
import Constellation from "./Constellation";
import LocalTime from "./LocalTime";
import SubmitLabel from "./SubmitLabel";
import { Button } from "./ui/button";
import { LiquidGlass } from "./ui/liquid-glass";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

const submitLabels: Record<Status, string> = {
  idle: "Send message",
  loading: "Sending…",
  success: "Sent!",
  error: "Send message",
};

const ERROR_MESSAGE = "Something went wrong. Please try again.";

const fieldClass =
  "block w-full rounded-md border border-foreground/10 bg-transparent px-3 py-2 text-base md:text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:ring-1 focus:ring-temerald-300 transition-shadow duration-(--duration-quick) ease-out t-stagger-line";

// An input can't have children, so the glass sits behind it. Its radius matches rounded-md.
const GlassField = ({ children }: { children: React.ReactNode }) => (
  <div className="relative isolate">
    <LiquidGlass
      aria-hidden="true"
      radius={6}
      scale={66}
      aberration={7.5}
      bevelDepth={37}
      frost={2.8}
      tint={0}
      className="t-stagger-glass pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-foreground/7 to-background/5"
    />
    {children}
  </div>
);

const Contact = () => {
  const { title: prefillTitle, message: prefillMessage } = useSearch({
    from: "/contact",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [filled, setFilled] = useState<Array<string>>([]);
  const formRef = useRef<HTMLFormElement>(null);

  // Only what's valid counts, so a half-typed email address doesn't.
  const updateFilled = () => {
    const fields =
      formRef.current?.querySelectorAll<HTMLInputElement>("[required]") ?? [];
    setFilled(
      Array.from(fields).flatMap((field) =>
        field.validity.valid ? field.name : [],
      ),
    );
  };

  // Fields can start out filled, from the link or by the browser.
  useEffect(updateFilled, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="w-full max-w-lg mx-auto px-6 py-8 flex flex-col gap-6 lg:max-w-none lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:px-8"
    >
      {/* One column on desktop. On smaller screens the details drop below the form. */}
      <div className="contents lg:relative lg:flex lg:flex-1 lg:flex-col lg:justify-end lg:gap-8 lg:self-stretch">
        {/* Above the text, or around it once there is room next to the form. */}
        <Constellation
          filled={filled}
          complete={status === "success"}
          className="t-stagger-line hidden w-full flex-1 [--i:2] lg:block xl:absolute xl:inset-0 xl:h-full"
        />
        <p className="t-stagger-line text-foreground/80 text-pretty lg:max-w-md lg:text-2xl lg:leading-snug lg:font-light">
          Let's draw a <span className="text-primary">constellation</span>.
          Whether you have a project in mind, an idea to build together, or a
          role for me, I'm all in.
        </p>
        <dl className="t-stagger-line order-last flex flex-wrap gap-x-10 gap-y-3 text-sm [--i:6] lg:order-0 lg:[--i:1]">
          <div className="flex flex-col gap-1">
            <dt className="sr-only">Email</dt>
            <dd>
              <a
                href="mailto:contact@ahmadmtr.dev"
                className="text-primary underline decoration-transparent underline-offset-4 transition-colors duration-(--duration-quick) ease-out hover:decoration-current focus-visible:decoration-current"
              >
                contact@ahmadmtr.dev
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="sr-only">Locations</dt>
            <dd className="text-foreground">Germany / Jordan</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="sr-only">Timezone</dt>
            <dd className="text-foreground">
              <LocalTime />
            </dd>
          </div>
        </dl>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onInput={updateFilled}
        className="flex flex-col gap-4 lg:w-120 lg:shrink-0"
      >
        <input
          type="hidden"
          name="access_key"
          value={import.meta.env.VITE_WEB3FORMS_KEY ?? ""}
        />
        <input
          type="hidden"
          name="form_source"
          value="ahmadmtr.dev portfolio"
        />

        <div className="flex flex-col gap-1.5 [--i:1]">
          <label
            htmlFor="title"
            className="t-stagger-line text-sm text-muted-foreground"
          >
            Title
          </label>
          <GlassField>
            <input
              id="title"
              name="title"
              type="text"
              required
              placeholder="What's this about?"
              defaultValue={prefillTitle ?? ""}
              className={fieldClass}
            />
          </GlassField>
        </div>

        <div className="flex flex-col gap-1.5 [--i:2]">
          <label
            htmlFor="name"
            className="t-stagger-line text-sm text-muted-foreground"
          >
            Name
          </label>
          <GlassField>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              className={fieldClass}
            />
          </GlassField>
        </div>

        <div className="flex flex-col gap-1.5 [--i:3]">
          <label
            htmlFor="email"
            className="t-stagger-line text-sm text-muted-foreground"
          >
            Email
          </label>
          <GlassField>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className={fieldClass}
            />
          </GlassField>
        </div>

        <div className="flex flex-col gap-1.5 [--i:4]">
          <label
            htmlFor="message"
            className="t-stagger-line text-sm text-muted-foreground"
          >
            Message
          </label>
          <GlassField>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="What's on your mind?"
              defaultValue={prefillMessage ?? ""}
              className={cn(fieldClass, "resize-none")}
            />
          </GlassField>
        </div>

        <Button
          type="submit"
          variant="cta"
          size="cta"
          disabled={status === "loading" || status === "success"}
          aria-busy={status === "loading"}
          className={cn(
            "t-stagger-line mt-1 w-full [--i:5]",
            status === "success" && "disabled:opacity-100",
          )}
        >
          <SubmitLabel
            label={submitLabels[status]}
            done={status === "success"}
          />
        </Button>

        <p role="status" className="sr-only">
          {status === "loading"
            ? "Sending your message"
            : status === "success"
              ? "Your message was sent."
              : ""}
        </p>

        <p role="alert" className="sr-only">
          {status === "error" ? ERROR_MESSAGE : ""}
        </p>
        {/* Always rendered, so it can also animate out. The alert above is what gets read. */}
        <div
          aria-hidden="true"
          data-open={status === "error"}
          className="t-acc-panel -mt-4"
        >
          <div className="t-acc-panel-inner">
            <p className="pt-4 text-center text-sm text-destructive">
              {ERROR_MESSAGE}
            </p>
          </div>
        </div>
      </form>
    </section>
  );
};

export default Contact;
