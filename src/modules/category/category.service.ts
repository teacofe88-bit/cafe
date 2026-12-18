import { AppDataSource } from "../../../data-source";
import { Category } from "./category.entity";

const repo = AppDataSource.getRepository(Category);

export const createCategory = async (data: any) => {
  const category = repo.create(data);
  return await repo.save(category);
};

export const getCategories = async (userId: number) => {
  return await repo.find({ where: { userId } });
};