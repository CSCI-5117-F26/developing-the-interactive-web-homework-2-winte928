import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';
import { getRequestEvent } from "$app/server";
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({params}) => {
    const event = getRequestEvent()
    const user = event.locals.user;
    if (!user) {
        redirect(303, "/");
    }
    
    if (!ObjectId.isValid(params.id)) {
        error(404, "To-do not found");
    }

    const todo = await db.collection("todos").findOne({
        _id: new ObjectId(params.id),
        userId: user.id
    });

    if (!todo) {
        error(404, "To-do not found");
    }

    return {todo:EJSON.serialize(todo)}
};