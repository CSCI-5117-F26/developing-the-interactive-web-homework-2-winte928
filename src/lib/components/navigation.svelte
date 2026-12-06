<script lang="ts">
    import Logout from "#lib/components/logout.svelte";
</script>

<nav>
    <a href="/todos">To-Dos</a>
    <a href="/done" data-sveltekit-preload-data="off">Completed To-Dos</a>
    <Logout />
</nav>