<script lang="ts">
    let text = $state("");
    let todos = $state<string[]>([]);
</script>

<h1>To-Do List</h1>

<input bind:value={text}>

<button onclick={() => {
    todos.unshift(text);
    text = "";
}}>Add</button>

{#each todos as todo}
    <p>{todo}</p>
{/each}

<a href="/done">Completed To-Dos</a>