<script lang="ts">
    import "../app.css";
    import { authClient } from "#lib/auth.client.js";
    import { goto } from "$app/navigation";
    import { resolve } from "$app/paths";

    const session = authClient.useSession();

    $effect(() => {
        if ($session.data) {
            goto(resolve("/todos"))
        }
    });
</script>

<main>
    <h1>Graduate Applications To-Do List Manager</h1>
    <p>Use this to keep track of your daily tasks!</p>
    <button
        onclick={async () => {
            await authClient.signIn.social({
                provider: "google",
                callbackURL: "/todos"
            });
        }}
    >Log In</button>

</main>

