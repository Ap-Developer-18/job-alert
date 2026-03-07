import { type SchemaTypeDefinition } from "sanity";
import { jobApplicationSchema } from "./jobApplication";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [jobApplicationSchema],
};
