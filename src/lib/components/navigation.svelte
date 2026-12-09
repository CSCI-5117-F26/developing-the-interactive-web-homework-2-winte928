<script lang="ts">
    import Logout from "#lib/components/logout.svelte";
    let {categories = []} = $props();
</script>

<nav>
    <h2>DayFlow</h2>
    <a href="/todos"><i class="fa-regular fa-clipboard"></i> To-Do List</a>
    <a href="/done" data-sveltekit-preload-data="off"><i class="fa-solid fa-check"></i> Completed Tasks</a>

    <h3>Folders</h3>
    <form method="POST" action="/todos?/create_category">
        <input name="name" placeholder="New folder...">
        <button type="submit"><i class="fa-solid fa-plus"></i></button>
    </form>
    {#each categories as category}
        <div class="folder">
            <a href="/todos/{category._id['$oid']}">
                <i class="fa-regular fa-folder"></i> {category.name}
            </a>
            <form method="POST" action="/todos?/delete_category">
                <input type="hidden" name="id" value={category._id['$oid']}>
                <button type="submit" class="delete" aria-label="Delete folder"><i class="fa-regular fa-trash-can"></i></button>
            </form>
        </div>
    {/each}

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

    input {
        width: 100%;
        padding: 8px 10px;
        border: 1px solid transparent;
        border-radius: 8px;
        font-size: 0.9rem;
    }

    .folder {
        display: flex;
        align-items: center;
    }

    .folder a {
        flex: 1;
        overflow-wrap: anywhere;
    }

    .folder form {
        margin: 0;
    }

    .delete {
        background-color: transparent;
        color: #737783;
        padding: 8px;
    }

    .delete:hover {
        background-color: #b8c2e1;
        color: #b91c1c;
    }
</style>