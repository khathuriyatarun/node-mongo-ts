import { User, IUser } from "../models/user.ts";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto.ts";

export async function createUser(data: CreateUserDTO): Promise<IUser> {
  const user = new User(data);
  return await user.save();
}

export async function getAllUsers(): Promise<IUser[]> {
  return await User.find();
}

export async function getUserById(id: string): Promise<IUser | null> {
  return await User.findById(id);
}

export async function updateUser(id: string, data: UpdateUserDTO): Promise<IUser | null> {
  return await User.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteUser(id: string): Promise<IUser | null> {
  return await User.findByIdAndDelete(id);
}
