import { createFileRoute } from "@tanstack/react-router";
import { Katalog } from "../Katalog";

export const Route = createFileRoute("/kategori")({ component: Katalog });
