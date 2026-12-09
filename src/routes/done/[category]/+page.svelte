<script lang="ts">
    import '#lib/assets/todolist.css';
    import Navigation from "#lib/components/navigation.svelte";

    const {data} = $props()
    let {todos, categories, category} = $derived(data);
</script>

<div class="page">
    <Navigation {categories}/>

    <main>
        <h1>Completed Tasks for {category.name}</h1>

        <a class="back" href="/todos/{category._id['$oid']}"><i class="fa-solid fa-arrow-left"></i>
            Back to {category.name}</a>

        {#each todos as todo}
            <div class="todo">
                <a href="/todo/{todo._id['$oid']}?from=/done/{category._id['$oid']}">{todo.text}</a>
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

    .back {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: #596eaf;
        text-decoration: none;
        font-size: 1rem;
        margin: 1rem 0;
    }

    .back:hover {
        text-decoration: underline;
    }
</style>