import { error } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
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

    const categories = await db.collection("categories").find({
        userId: user.id
    }).sort({name: 1})

    return {todo:EJSON.serialize(todo), categories:(await categories.toArray()).map(category => EJSON.serialize(category))}
};

export const actions: Actions = {
    change_category: async ({request, params}) => {
        const event = getRequestEvent()
        const user = event.locals.user;
        if (!user) {
            redirect(303, "/");
        }

        if (!ObjectId.isValid(params.id)) {
            error(404, "To-do not found");
        }

        const data = await request.formData();
        const categoryId = data.get("categoryId");

        if (categoryId === "") {
            await db.collection("todos").updateOne(
                {_id: new ObjectId(params.id), userId: user.id},
                {$unset: {categoryId: ""}}
            );
        } else if (typeof categoryId === "string" && ObjectId.isValid(categoryId)) {
            const category = await db.collection("categories").findOne({
                _id: new ObjectId(categoryId),
                userId: user.id
            });

            if (category) {
                await db.collection("todos").updateOne(
                    {_id: new ObjectId(params.id), userId: user.id},
                    {$set: {categoryId: category._id}}
                );
            }
        }
    }
};