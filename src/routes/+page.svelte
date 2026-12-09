<script lang="ts">
    import "../app.css";
    import { authClient } from "#lib/auth.client.js";
    import { goto } from "$app/navigation";
    import { resolve } from "$app/paths";

    const session = authClient.useSession();

    let username = $state("");
    let password = $state("");
    let email = $state("");
    let name = $state("");
    let create_account = $state(false);
    let error_message = $state("");

    $effect(() => {
        if ($session.data) {
            goto(resolve("/todos"))
        }
    });

    async function sign_in() {
        error_message = "";
        const {error} = await authClient.signIn.username({
            username: username,
            password: password
        });
        if (error) {
            error_message = error.message || "Unable to log in.";
        } else {
            goto(resolve("/todos"))
        }
    }

    async function sign_up() {
        error_message = "";
        const {error} = await authClient.signUp.email({
            name: name,
            email: email,
            username: username,
            password: password
        });
        if (error) {
            error_message = error.message || "Unable to create account.";
        } else {
            goto(resolve("/todos"))
        }
    }
</script>

<main>
    <section>
        <h1> DayFlow</h1>
        <h2>To-Do List Task Manager</h2>
        <p>Use this to keep track of your daily tasks!</p>
        <form onsubmit={(event)=>{
            event.preventDefault();

            if (create_account) {
                sign_up();
            } else {
                sign_in();
            }
        }}>

        {#if create_account}
            <input type="text" bind:value={name}
                placeholder="Name" aria-label="Name" required>
            <input type="email" bind:value={email}
                placeholder="Email" aria-label="Email" required>
        {/if}
        <input type="text" bind:value={username}
            placeholder="Username" aria-label="Username" required>
        <input type="password" bind:value={password}
            placeholder="Password" aria-label="Password" required>

        {#if error_message}
            <div class="error">{error_message}</div>
        {/if}

        {#if create_account}
            <button type="submit">Create Account</button>
        {:else}
            <button type="submit">Log In</button>
        {/if}
        </form>
        
        <button class="switch" onclick={()=>{
            create_account = !create_account;
            error_message = "";
        }}>
        {#if create_account}
            Already have an account? Log in
        {:else}
            Don't have an account? Sign up
        {/if}
        </button>

        <div class="separator">or</div>
        
        <button class="google"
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

    form {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    input {
        width: 100%;
        padding: 10px 15px;
        border: 1px solid #dce2e8;
        border-radius: 8px;
        font-size: 1rem;
    }

    .switch {
        background-color: transparent;
        color: #596eaf;
        font-size: 0.9rem;
        width: 100%;
        margin-top: 0.4rem;
    }

    .switch:hover {
        background-color: transparent;
        text-decoration: underline;
    }

    .separator {
        text-align: center;
        color: #737783;
        margin: 0;
        padding-bottom: 0.5rem;
    }

    .google {
        width: 100%;
    }

    .error {
        color: #b91c1c;
        font-size: 0.9rem;
    }
</style>