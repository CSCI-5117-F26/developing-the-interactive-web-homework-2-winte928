import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { getRequestEvent } from "$app/server";
import { error } from '@sveltejs/kit';

export const PUT: RequestHandler = async({request}) => {
    const event = getRequestEvent()
    const user = event.locals.user;
    if (!user) {
        error(401, "Unauthorized");
    }

    let data = await request.json();
    data = EJSON.deserialize(data)

    const todos = db.collection("todos")

    const filter = {"_id":data._id};

    const result = await todos.updateOne(filter, {
        $set: {
            text: data.text,
            done: data.done
        }
    });

    return Response.json(result)
}