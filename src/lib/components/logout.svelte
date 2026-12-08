<script lang="ts">
    import { authClient } from "#lib/auth.client.js";
    import { goto } from "$app/navigation";
    import { resolve } from "$app/paths";
</script>

<button
    onclick={async () => {
        await authClient.signOut();
        goto(resolve("/"))
    }}
><i class="fa-solid fa-arrow-right-from-bracket"></i> Log Out</button>

<style>
    button {
        background-color: transparent;
        color: #243447;
        border: 1px solid #243447;
        border-radius: 20px;
        padding: 10px 20px;
    }

    button:hover {
        color: #90a1cc;
        border: 1px solid #90a1cc
    }
</style>