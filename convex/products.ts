import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    const products = await ctx.db.query("products").withIndex("by_displayOrder").collect();
    // Attach image URLs
    const withUrls = await Promise.all(
      products.map(async (product) => {
        let imageUrl = null;
        if (product.imageId) {
          imageUrl = await ctx.storage.getUrl(product.imageId);
        }
        return { ...product, imageUrl };
      })
    );
    return withUrls;
  },
});

export const listByCategory = query({
  args: { categoryId: v.id("categories") },
  handler: async (ctx, args) => {
    const products = await ctx.db
      .query("products")
      .withIndex("by_category", (q) => q.eq("category", args.categoryId))
      .collect();
    const withUrls = await Promise.all(
      products.map(async (product) => {
        let imageUrl = null;
        if (product.imageId) {
          imageUrl = await ctx.storage.getUrl(product.imageId);
        }
        return { ...product, imageUrl };
      })
    );
    return withUrls;
  },
});

export const get = query({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
    if (!product) return null;
    let imageUrl = null;
    if (product.imageId) {
      imageUrl = await ctx.storage.getUrl(product.imageId);
    }
    return { ...product, imageUrl };
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    price: v.number(),
    category: v.id("categories"),
    imageId: v.optional(v.id("_storage")),
    isAvailable: v.boolean(),
    stockCount: v.optional(v.number()),
    hasQuantityDiscount: v.optional(v.boolean()),
    discountMinQuantity: v.optional(v.number()),
    discountAmount: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("products").collect();
    const maxOrder = existing.reduce((max, p) => Math.max(max, p.displayOrder), 0);
    return await ctx.db.insert("products", {
      ...args,
      displayOrder: maxOrder + 1,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("products"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    category: v.optional(v.id("categories")),
    imageId: v.optional(v.id("_storage")),
    isAvailable: v.optional(v.boolean()),
    stockCount: v.optional(v.number()),
    hasQuantityDiscount: v.optional(v.boolean()),
    discountMinQuantity: v.optional(v.number()),
    discountAmount: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    // Remove undefined fields
    const updates: Record<string, any> = {};
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) updates[key] = value;
    }
    await ctx.db.patch(id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const toggleAvailability = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
    if (!product) throw new Error("Product not found");
    await ctx.db.patch(args.id, { isAvailable: !product.isAvailable });
  },
});

export const generateUploadUrl = mutation({
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});
