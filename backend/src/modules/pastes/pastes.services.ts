import { generateId } from "../../utils/utils";
import { IPaste } from "./pastes.interface";
import { NewPaste, Paste, PastesRepository } from "./pastes.repository";


export const PastesServices = {

    async create(paste: IPaste){

        const id = generateId();

        const data: NewPaste = {
            ...paste,
            id,
            expiresAt: paste.expiresAt ? new Date(paste.expiresAt) : new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        };

        return await PastesRepository.insert(data);
        
    },

    async findById(id: string): Promise<Paste | null> {

        const paste = await PastesRepository.findById(id);

        if (paste && paste.expiresAt < new Date()) {
            return null;
        }

        return paste ?? null;
        
    }
}