import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ }) => {
    const todos = await db.collection("todos").find({done: true}).sort({_id: -1})

    return {todos:(await todos.toArray()).map(todo => EJSON.serialize(todo))}
};