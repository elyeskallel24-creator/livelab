import app from "../../worker/index.js";
export const onRequest = (ctx) => app.fetch(ctx.request, ctx.env);
