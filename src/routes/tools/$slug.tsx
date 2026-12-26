import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "../../Detail";
import { daftar } from "../../fitur/daftar";
export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => {
    if (!daftar.some((a) => a.slug === params.slug)) throw notFound();
  },
  component: Detail,
});
