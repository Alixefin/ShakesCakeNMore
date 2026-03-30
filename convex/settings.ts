import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

const DEFAULT_SETTINGS = {
  businessName: "Shakes Cake and More",
  whatsappNumber: "+2348143326379",
  tagline: "Freshly Baked with Love — Cakes, Pastries, Yoghurt & More",
  operatingHours: "Mon - Sat: 8:00 AM - 8:00 PM | Sun: 10:00 AM - 6:00 PM",
  contactEmail: "",
  primaryColour: "#D92626",
  instagramUrl: "",
  facebookUrl: "",
  tiktokUrl: "",
  announcementEnabled: false,
  announcementText: "",
  lowStockThreshold: 5,
  currencySymbol: "₦",
};

export const get = query({
  handler: async (ctx) => {
    const settings = await ctx.db.query("settings").first();
    if (!settings) return DEFAULT_SETTINGS;
    // Attach URLs for logo and hero image
    let logoUrl = null;
    let heroImageUrl = null;
    let heroCarouselUrls: { id: string, url: string | null }[] = [];

    if (settings.logoId) {
      logoUrl = await ctx.storage.getUrl(settings.logoId);
    }
    if (settings.heroImageId) {
      heroImageUrl = await ctx.storage.getUrl(settings.heroImageId);
    }
    if (settings.heroCarouselIds && settings.heroCarouselIds.length > 0) {
      heroCarouselUrls = await Promise.all(
        settings.heroCarouselIds.map(async (id) => {
          const url = await ctx.storage.getUrl(id);
          return { id, url };
        })
      );
    }

    return { ...settings, logoUrl, heroImageUrl, heroCarouselUrls };
  },
});

export const update = mutation({
  args: {
    businessName: v.optional(v.string()),
    whatsappNumber: v.optional(v.string()),
    tagline: v.optional(v.string()),
    operatingHours: v.optional(v.string()),
    contactEmail: v.optional(v.string()),
    logoId: v.optional(v.id("_storage")),
    heroImageId: v.optional(v.id("_storage")),
    heroCarouselIds: v.optional(v.array(v.id("_storage"))),
    primaryColour: v.optional(v.string()),
    instagramUrl: v.optional(v.string()),
    facebookUrl: v.optional(v.string()),
    tiktokUrl: v.optional(v.string()),
    announcementEnabled: v.optional(v.boolean()),
    announcementText: v.optional(v.string()),
    lowStockThreshold: v.optional(v.number()),
    currencySymbol: v.optional(v.string()),
    adminPassword: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("settings").first();
    const updates: Record<string, any> = {};
    for (const [key, value] of Object.entries(args)) {
      if (value !== undefined) updates[key] = value;
    }
    if (existing) {
      await ctx.db.patch(existing._id, updates);
    } else {
      await ctx.db.insert("settings", { ...DEFAULT_SETTINGS, ...updates });
    }
  },
});

export const generateUploadUrl = mutation({
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});
