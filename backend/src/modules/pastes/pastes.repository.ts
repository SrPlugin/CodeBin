import { eq, type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import { db } from "../../database";
import { pastes } from "../../database/schemas";

export type Paste = InferSelectModel<typeof pastes>;
export type NewPaste = InferInsertModel<typeof pastes>;

export const PastesRepository = {
	async insert(data: NewPaste): Promise<Paste> {
		const [result] = await db.insert(pastes).values(data).returning();
		return result;
	},

	async findById(id: string): Promise<Paste | undefined> {
		const [result] = await db.select().from(pastes).where(eq(pastes.id, id));
		return result;
	},
};
