<script lang="ts">
    let text = $state("");
    let id = $state(1);
    let todos = $state<{
        id: number;
        text: string;
        done: boolean;
    }[]>([]);
</script>

<h1>To-Do List</h1>

<input bind:value={text}>

<button onclick={()=>{
    if (text !== "") {
        todos.unshift({
            id: id,
            text: text,
            done: false
        });
        id++;
        text = "";
    }
}}>Add</button>

{#each todos as todo}
    {#if !todo.done}
        <div>
            <a href="/todo/{todo.id}">{todo.text}</a>
            <button onclick={()=>{todo.done = true}}>Done</button>
        </div>
    {/if}
{/each}

<a href="/done">Completed To-Dos</a>