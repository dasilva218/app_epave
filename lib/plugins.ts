import type { BetterAuthPlugin } from "better-auth";

export const myPlugin = () => {

  return {
    id: "my-plugin",
    onRequest: async (request, context) => {
      //do something
      console.log('ok');

    },
  } satisfies BetterAuthPlugin
}