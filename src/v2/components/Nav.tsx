"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CgMenuRightAlt } from "react-icons/cg";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { nav, site, socials } from "../data/site";
import { goTo } from "../hooks";
import styles from "./Nav.module.css";

const icons = [
  { label: "Email", href: `mailto:${site.email}`, Icon: MdEmail },
  { label: "LinkedIn", href: socials.linkedin, Icon: FaLinkedin },
  { label: "GitHub", href: socials.github, Icon: FaGithub },
  { label: "Facebook", href: socials.facebook, Icon: FaFacebook },
  { label: "Instagram", href: socials.instagram, Icon: FaInstagram },
];
const links = [{ id: "top", label: "Home" }, ...nav, { id: "contact", label: "Contact" }];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.setProperty("overflow", "hidden", "important");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.removeProperty("overflow");
    };
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.removeProperty("overflow");
    goTo(id);
  };

  return (
    <>
      <header className={styles.header}>
        <a href="#top" className={styles.logo} onClick={(e) => go(e, "top")} aria-label="Go to Home section">
          <Image src="/images/mg-logo.png" alt="MG Logo" width={110} height={110} priority />
        </a>
        <div className={styles.right}>
          <div className={styles.icons}>
            {icons.map(({ label, href, Icon }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
          <button type="button" className={styles.menu} onClick={() => setOpen(true)} aria-label="Open navigation menu" aria-expanded={open}>
            <CgMenuRightAlt aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className={`${styles.overlay} ${open ? styles.open : ""}`} inert={!open}>
        <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close navigation menu">
          <IoClose aria-hidden="true" />
        </button>
        <span className={styles.ghost} aria-hidden="true">Menu</span>
        <nav className={styles.panel} aria-label="Main">
          <ul>
            {links.map((l, i) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} style={{ transitionDelay: open ? `${250 + i * 55}ms` : "0ms" }}>
                  <small>0{i + 1}</small>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.panelIcons}>
            {icons.map(({ label, href, Icon }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            ))}
            <a className={styles.mail} href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
