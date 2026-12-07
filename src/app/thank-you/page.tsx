import type { Metadata } from "next";
import ThankYou from "@/v2/components/ThankYou";
import Shell from "@/v2/Shell";

export const metadata: Metadata = {
  title: "Thank you · Mariel Genodiala",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Shell>
      <ThankYou />
    </Shell>
  );
}
