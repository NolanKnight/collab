import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
	courses: defineTable({
		name: v.string(),
		creator: v.string(),
	}),
});