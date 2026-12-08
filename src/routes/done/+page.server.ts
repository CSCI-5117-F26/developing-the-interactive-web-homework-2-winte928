import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { getRequestEvent } from "$app/server";
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ }) => {
    const event = getRequestEvent()
    const user = event.locals.user;
    if (!user) {
        redirect(303, "/");
    }

    const todos = await db.collection("todos").find({
        done: true,
        userId: user.id
    }).sort({_id: -1})

    const categories = await db.collection("categories").find({
        userId: user.id
    }).sort({name: 1})

    return {todos:(await todos.toArray()).map(todo => EJSON.serialize(todo)), categories:(await categories.toArray()).map(category => EJSON.serialize(category))}
};