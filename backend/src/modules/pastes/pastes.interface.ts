import { NewPaste } from "./pastes.repository";

export interface IPaste {
    title: string;
    content: string;
    language: NewPaste["language"];
    description?: string;
    author?: string;
    expiresAt?: string;
}