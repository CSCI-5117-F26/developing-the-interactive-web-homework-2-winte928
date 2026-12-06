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
>Log Out</button>