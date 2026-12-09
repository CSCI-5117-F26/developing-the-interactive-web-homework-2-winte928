import { betterAuth } from "better-auth";
import { db, mongo_client } from "./mongo.server";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { CLIENT_ID, CLIENT_SECRET } from "$app/env/private";
import { username } from "better-auth/plugins";

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [username(), sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  },

  socialProviders: {
    google: {
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
    },
  }
});