import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const PUT: RequestHandler = async({request}) => {
    let data = await request.json();
    data = EJSON.deserialize(data)

    const todos = db.collection("todos")

    const filter = {"_id":data._id};

    const result = await todos.updateOne(
        filter,
        {$set: {done: true}}
    );

    return Response.json(result)
}