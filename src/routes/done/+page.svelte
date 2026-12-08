<script lang="ts">
    import '#lib/assets/todolist.css';
    import Navigation from "#lib/components/navigation.svelte";
    const {data} = $props()
    let {todos} = $derived(data);
</script>

<div class="page">
    <Navigation />

    <main>
        <h1>Completed To-Do List</h1>

        {#each todos as todo}
            <div class="todo">
                <a href="/todo/{todo._id['$oid']}">{todo.text}</a>
                <input type="checkbox" checked disabled>
            </div>
        {/each}
    </main>
</div>

<style>
    .todo a {
        text-decoration: line-through;
        color: #737783;
    }

    .todo input[type="checkbox"] {
        cursor: default;
    }
</style>