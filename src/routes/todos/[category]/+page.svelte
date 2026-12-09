<script lang="ts">
    import '#lib/assets/todolist.css';
    import Navigation from "#lib/components/navigation.svelte";

    const {data} = $props()
    let {todos, categories, category} = $derived(data);
    let text = $state("");

    async function complete_todo(todo: (typeof todos)[number]) {
        todo.done = true
        const response = await fetch("/api/todos/", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify(todo)
        })

        if (response.ok) {
            todos = todos.filter(t => t._id['$oid'] !== todo._id['$oid']);
        } else {
            todo.done = false
        }
    }
</script>

<div class="page">
    <Navigation {categories} />

    <main>
        <h1>{category.name}</h1>

        <a class="completed" href="/done/{category._id['$oid']}" data-sveltekit-preload-data="off"><i class="fa-solid fa-circle-check"></i>View Completed Tasks</a>

        <form method="POST" action="?/add">
            <input name="text" bind:value={text} placeholder="Add a new task...">
            <button type="submit"><i class="fa-solid fa-plus"></i> Add</button>
        </form>

        {#each todos as todo}
            <div class="todo">
                <input type="checkbox" checked={todo.done}
                    onchange={()=>{complete_todo(todo)}}>
                <a href="/todo/{todo._id['$oid']}?from=/todos/{category._id['$oid']}">{todo.text}</a>
            </div>
        {/each}
    </main>
</div>