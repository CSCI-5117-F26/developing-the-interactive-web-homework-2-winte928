<script lang="ts">
    import '#lib/assets/todolist.css';
    import Navigation from "#lib/components/navigation.svelte";
    const {data} = $props()
    let {todos, categories} = $derived(data);
</script>

<div class="page">
    <Navigation {categories}/>

    <main>
        <h1>Completed Tasks</h1>

        {#each todos as todo}
            <div class="todo">
                <a href="/todo/{todo._id['$oid']}?from=/done">{todo.text}</a>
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