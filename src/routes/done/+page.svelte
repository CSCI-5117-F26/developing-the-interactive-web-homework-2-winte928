<script lang="ts">
    import '#lib/assets/todolist.css';
    const {data} = $props()
    let {todos} = $derived(data);
</script>

<h1>Completed To-Do List</h1>

{#each todos as todo}
    <div class="todo">
        <a href="/todo/{todo._id['$oid']}">{todo.text}</a>
        <input type="checkbox" checked disabled>
    </div>
{/each}

<a href="/todos">To-Dos</a>