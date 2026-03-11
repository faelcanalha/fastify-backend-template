import type { GetUserWithFilterSchema } from "./user.schema";

type UserEntity = {
  id: string;
  username: string;
  password: string;
  email: string;
};

class UserService {
  public async createUser(data: Partial<UserEntity>) {
    // use db
    return data;
  }

  public async findUserById(userId: string) {
    // use db
    return userId;
  }

  public async findUserByFilters(data: GetUserWithFilterSchema) {
    // use db
    return data;
  }

  public async findUsers() {
    // use db
    const users = [{ id: 1, username: "unknown" }];
    return users;
  }
}

export const userService = new UserService();
