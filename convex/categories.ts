import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("categories").withIndex("by_displayOrder").collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    icon: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("categories").collect();
    const maxOrder = existing.reduce((max, c) => Math.max(max, c.displayOrder), 0);
    return await ctx.db.insert("categories", {
      ...args,
      displayOrder: maxOrder + 1,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("categories"),
    name: v.optional(v.string()),
    icon: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    const updates: Record<string, any> = {};
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) updates[key] = value;
    }
    await ctx.db.patch(id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("categories") },
  handler: async (ctx, args) => {
    // Check if any products use this category
    const products = await ctx.db
      .query("products")
      .withIndex("by_category", (q) => q.eq("category", args.id))
      .collect();
    if (products.length > 0) {
      throw new Error("Cannot delete category with existing products. Remove or reassign products first.");
    }
    await ctx.db.delete(args.id);
  },
});
