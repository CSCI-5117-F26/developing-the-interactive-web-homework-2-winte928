import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from "@sveltejs/kit";

export async function handle({ event, resolve }) {

  const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }

  const path = event.url.pathname;
    if (!session && (path === "/todos" || path === "/done" || path.startsWith("/todo/"))) {
        redirect(303, "/");
    }

  return svelteKitHandler({ event, resolve, auth, building });
}