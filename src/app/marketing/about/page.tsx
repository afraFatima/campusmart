
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <article className="max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">
        About CampusMart
      </h1>

      <p className="text-muted-foreground">
        CampusMart is a marketplace where university
        students buy and sell second-hand items.
      </p>

      <p>
        Our goal is to make buying and selling easier,
        affordable and convenient for students.
      </p>
    </article>
  );
}
