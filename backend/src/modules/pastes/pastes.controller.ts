import { Elysia, NotFoundError, t } from 'elysia';
import { PastesServices } from './pastes.services';

export const pastesController = new Elysia({ prefix: '/pastes' })
    .post('/', ({ body }) => PastesServices.create(body), {
        body: t.Object({
            title: t.String({ minLength: 1, maxLength: 100 }),
            content: t.String({ minLength: 1 }),
            language: t.String(),
            description: t.Optional(t.String()),
            author: t.Optional(t.String()),
            expiresAt: t.Optional(t.String()) 
        })
    })
    
    .get('/:id', async ({ params: { id } }) => {
        const paste = await PastesServices.findById(id)
        
        if (!paste) {
            throw new NotFoundError()
        }
        
        return paste 
    })