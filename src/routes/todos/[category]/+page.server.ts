import type { PageServerLoad, Actions } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { ObjectId } from 'mongodb';
import { getRequestEvent } from "$app/server";
import { redirect, error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({params}) => {
    const event = getRequestEvent()
    const user = event.locals.user;
    if (!user) {
        redirect(303, "/");
    }

    if (!ObjectId.isValid(params.category)) {
        error(404, "Category not found");
    }

    const category = await db.collection("categories").findOne({
        _id: new ObjectId(params.category),
        userId: user.id
    });

    if (!category) {
        error(404, "Category not found");
    }

    const todos = await db.collection("todos").find({
        done: false,
        userId: user.id,
        categoryId: category._id
    }).sort({_id: -1})

    const categories = await db.collection("categories").find({
        userId: user.id
    }).sort({name: 1})

    return {
        todos:(await todos.toArray()).map(todo => EJSON.serialize(todo)),
        categories:(await categories.toArray()).map(category => EJSON.serialize(category)),
        category:EJSON.serialize(category)
    }
};

export const actions: Actions = {
    add: async ({request, params}) => {
        const event = getRequestEvent()
        const user = event.locals.user;
        if (!user) {
            redirect(303, "/");
        }

        if (!ObjectId.isValid(params.category)) {
            error(404, "Category not found");
        }

        const category = await db.collection("categories").findOne({
            _id: new ObjectId(params.category),
            userId: user.id
        });

        if (!category) {
            error(404, "Category not found");
        }

        const data = await request.formData();
        const text = data.get("text");

        if (typeof text === "string") {
            await db.collection("todos").insertOne({
                text: text,
                done: false,
                userId: user.id,
                categoryId: category._id
            });
        }
    }
};