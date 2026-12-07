import Reveal from "./Reveal";

export default function SectionHeading({ no, label, title, accent }: { no: string; label: string; title: string; accent: string }) {
  return (
    <Reveal>
      <p className="lab"><b>{no}</b> {label}</p>
      <h2 className="title">{title} <em>{accent}</em></h2>
    </Reveal>
  );
}
