<script lang="ts">
    import Logout from "#lib/components/logout.svelte";
</script>

<nav>
    <h2>DayFlow</h2>
    <a href="/todos"><i class="fa-regular fa-clipboard"></i> To-Do List</a>
    <a href="/done" data-sveltekit-preload-data="off"><i class="fa-solid fa-check"></i> Completed Tasks</a>
    <footer>
        <Logout />
    </footer>
</nav>

<style>
    nav {
        display: flex;
        flex-direction: column;
        width: 240px;
        min-height: 100vh;
        background-color: rgb(226, 230, 239);
        padding: 1rem;
        gap: 0.5rem;
    }

    h2 {
        font-size: 1.5rem;
        color: #243447;
        margin: 0.5rem 1rem;
        padding-bottom: 10px;
    }

    a {
        display: flex;
        align-items: center;
        color: #243447;
        text-decoration: none;
        border-radius: 8px;
        font-size: 1rem;
        padding: 0.5rem 1rem;
    }

    a:hover {
        background-color: #b8c2e1;
    }

    footer {
        margin-top: auto;
        margin-left: 1rem;
        padding-bottom: 0.5rem;
    }

    a i {
        margin-right: 10px;
    }
</style>