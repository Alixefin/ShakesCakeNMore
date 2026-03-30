import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  products: defineTable({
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
    displayOrder: v.number(),
    createdAt: v.number(),
  }).index("by_category", ["category"])
    .index("by_displayOrder", ["displayOrder"]),

  categories: defineTable({
    name: v.string(),
    icon: v.string(),
    displayOrder: v.number(),
  }).index("by_displayOrder", ["displayOrder"]),

  settings: defineTable({
    businessName: v.string(),
    whatsappNumber: v.string(),
    tagline: v.string(),
    operatingHours: v.string(),
    contactEmail: v.string(),
    logoId: v.optional(v.id("_storage")),
    heroImageId: v.optional(v.id("_storage")),
    heroCarouselIds: v.optional(v.array(v.id("_storage"))),
    primaryColour: v.string(),
    instagramUrl: v.string(),
    facebookUrl: v.string(),
    tiktokUrl: v.string(),
    announcementEnabled: v.boolean(),
    announcementText: v.string(),
    lowStockThreshold: v.number(),
    currencySymbol: v.string(),
    adminPassword: v.optional(v.string()),
  }),

  adminSessions: defineTable({
    token: v.string(),
    createdAt: v.number(),
    expiresAt: v.number(),
  }).index("by_token", ["token"]),
});
