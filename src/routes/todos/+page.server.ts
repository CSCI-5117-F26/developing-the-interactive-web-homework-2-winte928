import type { PageServerLoad, Actions } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';
import { getRequestEvent } from "$app/server";
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ }) => {
    const event = getRequestEvent()
    const user = event.locals.user;
    if (!user) {
        redirect(303, "/");
    }

    const todos = await db.collection("todos").find({
        done: false,
        userId: user.id
    }).sort({_id: -1})

    const categories = await db.collection("categories").find({
        userId: user.id
    }).sort({name: 1})

    return {todos:(await todos.toArray()).map(todo => EJSON.serialize(todo)),
        categories:(await categories.toArray()).map(category => EJSON.serialize(category))}
};

export const actions: Actions = {
    add: async ({request}) => {
        const event = getRequestEvent()
        const user = event.locals.user;
        if (!user) {
            redirect(303, "/");
        }

        const data = await request.formData();
        const text = data.get("text");
        if (typeof text === "string") {
            await db.collection("todos").insertOne({
                text: text,
                done: false,
                userId: user.id
            });
        }
    },

    complete: async ({request}) => {
        const event = getRequestEvent()
        const user = event.locals.user;
        if (!user) {
            redirect(303, "/");
        }

        const data = await request.formData();
        const id = data.get("id");
        if (typeof id === "string" && ObjectId.isValid(id)) {
            await db.collection("todos").updateOne(
                {_id: new ObjectId(id), userId: user.id},
                {$set: {done: true}}
            );
        }
    },

    create_category: async ({request}) => {
        const event = getRequestEvent()
        const user = event.locals.user;
        if (!user) {
            redirect(303, "/");
        }

        const data = await request.formData();
        const name = data.get("name");

        if (typeof name === "string" && name.trim() !== "") {
            await db.collection("categories").insertOne({
                name: name.trim(),
                userId: user.id
            });
        }
    },

    delete_category: async ({request}) => {
        const event = getRequestEvent()
        const user = event.locals.user;
        if (!user) {
            redirect(303, "/");
        }
    
        const data = await request.formData();
        const id = data.get("id");
    
        if (typeof id === "string" && ObjectId.isValid(id)) {
            await db.collection("categories").deleteOne({
                _id: new ObjectId(id),
                userId: user.id
            });
        }
        redirect(303, "/todos");
    }
};