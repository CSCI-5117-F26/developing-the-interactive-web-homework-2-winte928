<script lang="ts">
    const {data} = $props()
    let {todos} = $derived(data);

    let text = $state("");

    async function complete_todo(todo: (typeof todos)[number]) {
        const response = await fetch("/api/todos/", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify(todo)
        })

        if (response.ok) {
            todos = todos.filter(t => t._id['$oid'] !== todo._id['$oid']);
        }
    }
</script>

<h1>To-Do List</h1>

<form method="POST" action="?/add">
    <input name="text" bind:value={text}>
    <button type="submit">Add</button>
</form>

{#each todos as todo}
    <div>
        <input type="checkbox" checked={todo.done}
            onchange={()=>{complete_todo(todo)}}>
        <a href="/todo/{todo._id['$oid']}">{todo.text}</a>
    </div>
{/each}

<a href="/done">Completed To-Dos</a>