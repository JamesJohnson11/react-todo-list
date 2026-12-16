import { z } from "zod";
import { sanitizeText } from "./sanitize.js";

export const MAX_TODO_TITLE_LENGTH = 200;

const plainTextTitleSchema = z
  .string()
  .trim()
  .min(1, "Please enter a task title.")
  .max(
    MAX_TODO_TITLE_LENGTH,
    `Task titles cannot exceed ${MAX_TODO_TITLE_LENGTH} characters.`
  );

// Sanitizes raw input, then validates the resulting text.
export const todoTitleSchema = z
  .string()
  .max(2000, "Submitted input is too long.")
  .transform(sanitizeText)
  .pipe(plainTextTitleSchema);

// Validates a title that is already plain text.
export function validateTodoTitle(title) {
  return plainTextTitleSchema.safeParse(title);
}

// Processes raw user input.
export function parseTodoTitle(title) {
  return todoTitleSchema.safeParse(title);
}

export function isValidTodoTitle(title) {
  return validateTodoTitle(title).success;
}

export const todoIdSchema = z.union([
  z.string().trim().min(1, "Invalid todo ID."),
  z.number().int().positive(),
]);

export function validateTodoId(id) {
  return todoIdSchema.safeParse(id);
}