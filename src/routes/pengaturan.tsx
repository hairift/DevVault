import { createFileRoute } from "@tanstack/react-router";
import { Pengaturan } from "../Pengaturan";

export const Route = createFileRoute("/pengaturan")({ component: Pengaturan });
