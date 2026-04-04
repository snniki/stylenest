import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";

// USERS TABLE
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  password: text("password").notNull(),
});

// PRODUCTS TABLE
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name"),
  price: integer("price"),
  category: text("category"),
  image: text("image"),
  description: text("description"),
});