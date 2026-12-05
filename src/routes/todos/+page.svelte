<script lang="ts">
    const {data} = $props()
    const {todos} = data;

    let text = $state("");
</script>

<h1>To-Do List</h1>

<input bind:value={text}>
<button>Add</button>

{#each todos as todo}
    <div>
        <input type="checkbox" checked={todo.done}>
        <a href="/todo/{todo._id['$oid']}">{todo.text}</a>
    </div>
{/each}

<a href="/done">Completed To-Dos</a>