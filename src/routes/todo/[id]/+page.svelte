<script lang="ts">
    import Navigation from "#lib/components/navigation.svelte";

    const {data} = $props()
    const {todo} = $derived(data);

    let editing_text = $state(false)
    let text = $state("")

    function edit_text() {
        todo.text = text
        editing_text = false

        fetch("/api/todos/", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify(todo)
        })
    }

    function complete_todo() {
        todo.done = true

        fetch("/api/todos/", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify(todo)
        })
    }
</script>

<Navigation />

<main>
    <h1>To-Do Details</h1>

    {#if !editing_text}
        <p>{todo.text}</p>
        <button onclick={()=>{
            text = todo.text
            editing_text = true
        }}>Edit</button>
    {:else}
        <textarea bind:value={text}></textarea>
        <button onclick={()=>{edit_text()}}>Save</button>
    {/if}

    <input type="checkbox" checked={todo.done}
        disabled={todo.done}
        onchange={()=>{complete_todo()}}>
</main>