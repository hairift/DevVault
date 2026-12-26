import { createFileRoute } from "@tanstack/react-router";
import { Katalog } from "../../Katalog";

export const Route = createFileRoute("/tools/")({ component: Katalog });
