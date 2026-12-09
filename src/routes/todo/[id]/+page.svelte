<script lang="ts">
    import Navigation from "#lib/components/navigation.svelte";
    import { page } from "$app/state";

    const {data} = $props()
    const {todo, categories} = $derived(data);

    const category = $derived(categories.find(category =>
        category._id['$oid'] === todo.categoryId?.['$oid']
    ));

    const from = $derived(page.url.searchParams.get("from"));

    const back_category = $derived(categories.find(category =>
        from === `/todos/${category._id['$oid']}` ||
        from === `/done/${category._id['$oid']}`
    ));
    const back = $derived.by(() => {
        if (from === "/done") {
            return "/done";
        }
        if (back_category && from) {
            return from;
        }
        return "/todos";
    });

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

<div class="page">
    <Navigation {categories}/>

    <main>
        <a class="back" href={back}>
            <i class="fa-solid fa-arrow-left"></i>
            {#if back === "/todos"}
                Back to To-Do List
            {:else if back.startsWith("/done")}
                Back to {back_category?.name} Completed Tasks
            {:else}
                Back to {back_category?.name}
            {/if}
        </a>

        <h1>To-Do Details</h1>

        {#if !editing_text}
            <p>{todo.text}</p>
            {#if !todo.done}
                <button onclick={()=>{
                    text = todo.text
                    editing_text = true
                }}><i class="fa-solid fa-pen-to-square"></i>Edit</button>
            {/if}
        {:else}
            <textarea bind:value={text}></textarea>
            <button onclick={()=>{edit_text()}}><i class="fa-solid fa-check"></i>Save</button>
        {/if}
        <form method="POST" action="?/change_category&from={back}">
            <label for="category">Folder:</label>
            <select id="category" name="categoryId"
                value={category?._id['$oid'] || ""}>
                <option value="">No folder</option>
                {#each categories as category}
                    <option value={category._id['$oid']}>
                        {category.name}
                    </option>
                {/each}
            </select>
            <button type="submit">Save</button>
        </form>
        <label>
            <input type="checkbox" checked={todo.done}
                disabled={todo.done}
                onchange={()=>{complete_todo()}}>
            Mark as completed
        </label>
    </main>
</div>

<style>
    h1 {
        font-size: 2rem;
        margin: 0;
        color: #243447;
    }

    p, textarea {
        display: block;
        width: 100%;
        min-height: 150px;
        background-color: #f3f5fa;
        border: 1px solid #dce2e8;
        border-radius: 8px;
        padding: 1rem;
        font-family: inherit;
        font-size: 1rem;
        line-height: 1.5;
        margin: 1rem 0;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }

    textarea {
        resize: vertical;
    }

    button {
        background-color: #596eaf;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 7px 15px;
        font-size: 1rem;
    }

    button:hover {
        background-color: #485c99;
    }

    button i {
        margin-right: 5px;
    }

    label {
        display: flex;
        align-items: center;
        gap: 7px;
        margin-top: 2rem;
    }

    input[type="checkbox"] {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
        accent-color: #596eaf;
    }

    .back {
        margin-bottom: 1rem;
        gap: 7px;
        display: inline-flex;
        align-items: center;
        color: #596eaf;
        text-decoration: none;
        font-size: 0.9rem;
    }

    .back:hover {
        color: #485c99;
        text-decoration: underline;
    }

    form {
        display: flex;
        align-items: center;
        margin-top: 2rem;
    }

    form label {
        margin: 0;
    }

    select {
        padding: 8px 12px;
        border: 1px solid #dce2e8;
        border-radius: 8px;
        color: #243447;
        font-size: 1rem;
        min-width: 200px;
        cursor: pointer;
    }
</style>