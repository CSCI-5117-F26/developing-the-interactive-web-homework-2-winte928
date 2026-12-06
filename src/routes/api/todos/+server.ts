import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { getRequestEvent } from "$app/server";
import { error } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';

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

    const result = await todos.replaceOne(filter, {
        _id: data._id,
        text: data.text,
        done: data.done,
        userId: user.id
    });

    return Response.json(result)
}