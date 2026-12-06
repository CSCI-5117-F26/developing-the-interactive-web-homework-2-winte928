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