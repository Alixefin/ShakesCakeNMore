import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Simple admin password approach for Phase 1
// The password is stored as an env variable ADMIN_PASSWORD
// Default: "admin123" — should be changed immediately

export const login = mutation({
  args: { password: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const settings = await ctx.db.query("settings").first();
    const isPasswordRequired = !!(settings && settings.adminPassword && settings.adminPassword.trim().length > 0);
    
    if (isPasswordRequired) {
      if (args.password !== settings.adminPassword) {
        throw new Error("Invalid password");
      }
    }

    // Generate a session token
    const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
    const now = Date.now();
    await ctx.db.insert("adminSessions", {
      token,
      createdAt: now,
      expiresAt: now + 24 * 60 * 60 * 1000, // 24 hours
    });
    return { token };
  },
});

export const checkPasswordRequired = query({
  handler: async (ctx) => {
    const settings = await ctx.db.query("settings").first();
    return !!(settings && settings.adminPassword && settings.adminPassword.trim().length > 0);
  },
});

export const verifySession = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    if (!args.token) return { valid: false };
    const session = await ctx.db
      .query("adminSessions")
      .withIndex("by_token", (q) => q.eq("token", args.token))
      .first();
    if (!session) return { valid: false };
    if (session.expiresAt < Date.now()) return { valid: false };
    return { valid: true };
  },
});

export const logout = mutation({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("adminSessions")
      .withIndex("by_token", (q) => q.eq("token", args.token))
      .first();
    if (session) {
      await ctx.db.delete(session._id);
    }
  },
});
