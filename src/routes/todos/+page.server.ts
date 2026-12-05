import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ }) => {
    const todos = await db.collection("todos").find({done: false})

    return {todos:EJSON.serialize(await todos.toArray())}
};