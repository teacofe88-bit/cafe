import { AppDataSource } from "../data-source";
import { Admin } from "./modules/admin/admin.entity";
import { createAdmin } from "./modules/admin/admin.service";

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected for seeding...");

    const repo = AppDataSource.getRepository(Admin);
    const phone = "9629398197";

    const existing = await repo.findOne({ where: { phone } });

    if (existing) {
      console.log("Admin with this phone already exists.");
    } else {
      const adminData = {
        name: "Naveen kumar",
        phone: phone,
        password: "Naveen@1411",
      };

      const admin: any = await createAdmin(adminData);
      console.log("Admin created successfully:", admin.name || "Admin");
    }

    await AppDataSource.destroy();
    console.log("Seeding completed and connection closed.");
  } catch (error) {
    console.error("Error during seeding:", error);
    process.exit(1);
  }
}

seed();
