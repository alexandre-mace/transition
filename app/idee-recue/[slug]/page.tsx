import { debunks } from "@/data/debunks";
import { slugify } from "@/lib/utils";
import Debunk from "@/components/Debunk";
import { LinkButton } from "@/components/ui/button";
import Link from "next/link";
import "react-medium-image-zoom/dist/styles.css";
import React from "react";
import SimilarDebunks from "@/components/SimilarDebunks";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const debunk = debunks.find(
    (debunk) => slugify(debunk.question) === slugify(slug),
  );

  if (typeof debunk === "undefined") {
    return null;
  }

  const similarDebunks = debunks.filter(
    (filterDebunk) =>
      filterDebunk !== debunk &&
      debunk.tags.some((tag) => filterDebunk.tags.includes(tag)),
  );

  return (
    <main className={"space-y-6 sm:space-y-14"}>
      <section className={"container pt-20"}>
        <div className={"mx-auto max-w-2xl"}>
          <Debunk key={debunk.question} debunk={debunk} />
        </div>
      </section>
      <SimilarDebunks similarDebunks={similarDebunks} />
      <section className={"flex justify-center"}>
        <LinkButton href="/" size="lg">
          Découvrir les autres idées reçues
        </LinkButton>
      </section>
    </main>
  );
}
