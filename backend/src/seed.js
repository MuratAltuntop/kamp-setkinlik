import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

try {
  await connectDatabase();
  await Event.deleteMany({});
  await User.deleteMany({});
  // Seed kullanıcısının parolası bilinmek zorunda değil: rastgele, hash olarak saklanır
  const passwordHash = await bcrypt.hash(crypto.randomBytes(16).toString("hex"), 10);
  const owner = await User.create({
    name: "Seed Kullanıcısı",
    email: "seed@kampus.local",
    passwordHash,
  });
  const created = await Event.insertMany(
    seedEvents.map((e) => ({ ...e, owner: owner._id })),
  );
  console.log(`${created.length} etkinlik eklendi`);
} catch (err) {
  console.error(`Seed başarısız: ${err.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
