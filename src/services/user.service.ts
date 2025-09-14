import * as userDao from "../dao/user.dao.ts";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto.ts";

export const createUser = (data: CreateUserDTO) => userDao.createUser(data);
export const getUsers = () => userDao.getAllUsers();
export const getUser = (id: string) => userDao.getUserById(id);
export const updateUser = (id: string, data: UpdateUserDTO) => userDao.updateUser(id, data);
export const deleteUser = (id: string) => userDao.deleteUser(id);
