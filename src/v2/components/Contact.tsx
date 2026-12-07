"use client";

import emailjs from "@emailjs/browser";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { site, socials } from "../data/site";
import Reveal from "./Reveal";
import styles from "./Contact.module.css";

export interface Draft {
  subject: string;
  message: string;
}

type Status = "idle" | "sending" | "error";

export default function Contact({ draft, onDraft }: { draft: Draft; onDraft: (d: Draft) => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const router = useRouter();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      await emailjs.send(
        "service_0nge279",
        "template_cg7641d",
        {
          from_name: `${data.get("firstName")} ${data.get("lastName")}`,
          from_email: data.get("email"),
          reply_to: data.get("email"),
          subject: draft.subject,
          message: draft.message,
          to_email: site.email,
        },
        { publicKey: "4B002ZSsgYRjE2aiJ" },
      );
      // the thank-you page greets the sender by name; kept out of the URL on purpose
      sessionStorage.setItem("v2-sender", String(data.get("firstName")).trim());
      router.push("/thank-you");
    } catch (error) {
      console.error("Failed to send email:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <section id="contact" className={`section ${styles.contact}`} data-word="Hello">
        <div className="wrap">
          <Reveal>
            <p className="lab"><b>07</b> Contact</p>
            <h2 className="title">Let&apos;s build something <em>great</em></h2>
            <a className={styles.mail} href={`mailto:${site.email}`}>{site.email}</a>
          </Reveal>
          <Reveal>
            <form className={styles.form} onSubmit={submit}>
              <label>First Name<input name="firstName" autoComplete="given-name" required /></label>
              <label>Last Name<input name="lastName" autoComplete="family-name" required /></label>
              <label className={styles.full}>Email<input name="email" type="email" autoComplete="email" required /></label>
              <label className={styles.full}>Subject<input name="subject" required value={draft.subject} onChange={(e) => onDraft({ ...draft, subject: e.target.value })} /></label>
              <label className={styles.full}>Message<textarea id="v2-message" name="message" rows={5} required value={draft.message} onChange={(e) => onDraft({ ...draft, message: e.target.value })} /></label>
              <div className={styles.full}>
                <button className="pill" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send"}</button>
                <p role="status">
                  {status === "error" && `Failed to send message. Please try again, or email ${site.email}.`}
                </p>
              </div>
            </form>
          </Reveal>
          <div className={styles.links}>
            {Object.entries(socials).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <span suppressHydrationWarning>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.motto}</span>
      </footer>
    </>
  );
}
