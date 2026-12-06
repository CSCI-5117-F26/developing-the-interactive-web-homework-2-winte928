import type { PageServerLoad, Actions } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';

export const load: PageServerLoad = async ({ }) => {
    const todos = await db.collection("todos").find({done: false}).sort({_id: -1})

    return {todos:(await todos.toArray()).map(todo => EJSON.serialize(todo))}
};

export const actions: Actions = {
    add: async ({request}) => {
        const data = await request.formData();
        const text = data.get("text");

        if (typeof text === "string" && text.trim() !== "") {
            await db.collection("todos").insertOne({
                text: text,
                done: false
            });
        }
    },

    complete: async ({request}) => {
        const data = await request.formData();
        const id = data.get("id");

        if (typeof id === "string" && ObjectId.isValid(id)) {
            await db.collection("todos").updateOne(
                {_id: new ObjectId(id)},
                {$set: {done: true}}
            );
        }
    }
};