import {
  createRootRoute,
  HeadContent,
  Scripts,
  Outlet,
} from "@tanstack/react-router";
import gaya from "../gaya.css?url";
import { Bingkai } from "../Bingkai";
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DevVault • Developer Workspace" },
    ],
    links: [
      { rel: "stylesheet", href: gaya },
      { rel: "icon", href: "/favicon.svg" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  }),
  component: () => (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        <Bingkai>
          <Outlet />
        </Bingkai>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: () => (
    <>
      <h1>404 · Halaman tidak ditemukan</h1>
      <a href="/">Kembali ke dasbor</a>
    </>
  ),
});
