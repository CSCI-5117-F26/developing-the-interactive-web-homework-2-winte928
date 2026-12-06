<script lang="ts">
    import '#lib/assets/todolist.css';
    import Navigation from "#lib/components/navigation.svelte";

    const {data} = $props()
    let {todos} = $derived(data);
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

<Navigation />

<main>
    <h1>To-Do List</h1>

    <form method="POST" action="?/add">
        <input name="text" bind:value={text}>
        <button type="submit">Add</button>
    </form>

    {#each todos as todo}
        <div class="todo">
            <input type="checkbox" checked={todo.done}
                onchange={()=>{complete_todo(todo)}}>
            <a href="/todo/{todo._id['$oid']}">{todo.text}</a>
        </div>
    {/each}
</main>