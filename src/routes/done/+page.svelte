<script lang="ts">
    let todos = $state<{
        id: number;
        text: string;
        done: boolean;
    }[]>([]);
</script>

<h1>Completed To-Do List</h1>

{#each todos as todo}
    {#if todo.done}
        <div>
            <a href="/todo/{todo.id}">{todo.text}</a>
            <input type="checkbox" checked disabled>
        </div>
    {/if}
{/each}

<a href="/todos">To-Dos</a>