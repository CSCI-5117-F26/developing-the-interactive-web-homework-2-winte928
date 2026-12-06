<script lang="ts">
    const {data} = $props()
    const {todo} = $derived(data);

    let editing_text = $state(false)
    let text = $state(todo.text)

    function edit_text() {
        editing_text = false
    }
</script>

<main>
    <h1>To-Do Details</h1>

    {#if !editing_text}
        <p>{text}</p>
        <button onclick={()=>{editing_text=true}}>Edit</button>
    {:else}
        <textarea bind:value={text}></textarea>
        <button onclick={()=>{edit_text()}}>Save</button>
    {/if}

    <input type="checkbox" checked={todo.done}>

    <a href="/todos">To-Dos</a>
</main>