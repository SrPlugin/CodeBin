import { Elysia, NotFoundError } from "elysia";
import { pastesController } from "./modules/pastes/pastes.controller";
import cors from "@elysiajs/cors";

const app = new Elysia()
	.use(cors({
		methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization'],
		origin: true,
	}))
    .error({
        NOT_FOUND_ERROR: NotFoundError 
    })
    .onError(({ code, error, set }) => {
        switch (code) {
            case 'NOT_FOUND_ERROR':
                set.status = 404
                return { error: error.message }
            
            case 'NOT_FOUND': 
                return { error: 'Route not found' }
        }
    })
    .group('/api/v1', (app) => app.use(pastesController))
    .listen(process.env.PORT!)

console.log(`Code bin running at ${app.server?.hostname}:${app.server?.port}`)