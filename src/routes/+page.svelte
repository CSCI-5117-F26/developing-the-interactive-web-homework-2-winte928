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
    <section>
        <h1> DayFlow</h1>
        <h2>To-Do List Task Manager</h2>
        <p>Use this to keep track of your daily tasks!</p>
        <button
            onclick={async () => {
                await authClient.signIn.social({
                    provider: "google",
                    callbackURL: "/todos"
                });
            }}
        >Log In with Google</button>
    </section>
    <img src="/landing.jpg" alt="Laptop, notebook, and mouse">
</main>

<style>
    header {
        padding: 2rem 5rem;
        font-size: 1.5rem;
        font-weight: bold;
    }

    main {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        gap: 5rem;
        padding: 2rem;
        flex-wrap: wrap;
    }

    section {
        width: 400px;
    }

    h1 {
        font-size: 3.75rem;
        margin: 0;
    }

    h2 {
        font-size: 1.75rem;
        margin: 1rem 0;
    }

    p {
        font-size: 1.25rem;
        color: #737783;
        border-left: 3px solid #7e90cf;
        padding-left: 1rem;
        margin: 2rem 0;
    }

    img {
        width: 450px;
        max-width: 100%;
        height: auto;
    }

    button {
        background-color: #596eaf;
        color: white;
        border: none;
        border-radius: 20px;
        padding: 10px 20px;
        font-size: 1rem;
    }

    button:hover {
        background-color: #798bc7;
    }
</style>