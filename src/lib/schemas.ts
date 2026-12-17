import {z} from "zod";
export const contactSchema=z.object({name:z.string().trim().min(2,"Please enter your name.").max(80).regex(/^[\p{L}\s'-]+$/u,"Use letters and spaces only."),email:z.email("Enter a valid email address."),message:z.string().trim().min(10,"Message must be at least 10 characters.").max(500,"Message must be 500 characters or fewer.")});
export type ContactValues=z.infer<typeof contactSchema>;
