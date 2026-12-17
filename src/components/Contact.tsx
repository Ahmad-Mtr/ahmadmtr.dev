import { useState } from "react";
import { useSearch } from "@tanstack/react-router";
import { Button } from "./ui/button";

type Status = "idle" | "loading" | "success" | "error";

const Contact = () => {
  const { title: prefillTitle, message: prefillMessage } = useSearch({ from: "/contact" });
  const [status, setStatus] = useState<Status>("idle");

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
      className="w-full max-w-lg mx-auto px-4 py-8 flex flex-col gap-6"
    >
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-foreground">Get in touch</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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

        <div className="flex flex-col gap-1.5">
          <label htmlFor="title" className="text-sm text-muted-foreground">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="What's this about?"
            defaultValue={prefillTitle ?? ""}
            className="w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-base md:text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:ring-1 focus:ring-temerald-300 transition"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm text-muted-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className="w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-base md:text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:ring-1 focus:ring-temerald-300 transition"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm text-muted-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-base md:text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:ring-1 focus:ring-temerald-300 transition"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm text-muted-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="What's on your mind?"
            defaultValue={prefillMessage ?? ""}
            className="w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-base md:text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:ring-1 focus:ring-temerald-300 transition resize-none"
          />
        </div>

        <Button
          type="submit"
          variant="cta"
          size="cta"
          disabled={status === "loading" || status === "success"}
          className="mt-1 w-full"
        >
          {status === "loading"
            ? "Sending…"
            : status === "success"
              ? "Sent!"
              : "Send message"}
        </Button>

        <p role="status" className="sr-only">
          {status === "loading" ? "Sending your message" : status === "success" ? "Your message was sent." : ""}
        </p>

        {status === "error" && (
          <p role="alert" className="text-center text-sm text-destructive">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </section>
  );
};

export default Contact;
