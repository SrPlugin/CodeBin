import { randomFillSync } from "node:crypto";

const alphabet =
	"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

export const generateId = (length: number = 6): string => {
	const bytes = new Uint8Array(length);
	randomFillSync(bytes);

	let id = "";
	for (let i = 0; i < length; i++) {
		id += alphabet[bytes[i] % alphabet.length];
	}

	return id;
};