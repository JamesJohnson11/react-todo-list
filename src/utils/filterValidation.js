import { z } from "zod";

export const MAX_SEARCH_LENGTH = 200;

export const searchTermSchema = z
  .string()
  .trim()
  .max(
    MAX_SEARCH_LENGTH,
    "Search terms cannot exceed 200 characters."
  );

export const sortBySchema = z.enum([
  "createdAt",
  "title",
]);

export const sortDirectionSchema = z.enum([
  "asc",
  "desc",
]);

export const statusFilterSchema = z.enum([
  "all",
  "active",
  "completed",
]);

export const pageSchema = z.coerce
  .number()
  .int()
  .min(1)
  .max(Number.MAX_SAFE_INTEGER);

export const limitSchema = z.coerce
  .number()
  .int()
  .min(2)
  .max(99);

export const queryParamsSchema = z.object({
  status: statusFilterSchema.catch("all"),
  page: pageSchema.catch(1),
  limit: limitSchema.catch(10),
});

export const todoFiltersSchema = z.object({
  sortBy: sortBySchema,
  sortDirection: sortDirectionSchema,
  filterTerm: searchTermSchema,
});