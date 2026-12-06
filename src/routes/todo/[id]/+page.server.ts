import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';

export const load: PageServerLoad = async ({params}) => {
    if (!ObjectId.isValid(params.id)) {
        error(404, "To-do not found");
    }

    const todo = await db.collection("todos").findOne({
        _id: new ObjectId(params.id)
    });

    if (!todo) {
        error(404, "To-do not found");
    }

    return {todo:EJSON.serialize(todo)}
};