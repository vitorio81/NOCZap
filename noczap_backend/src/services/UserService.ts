import { User } from "../model/User";
import { HttpError } from "../errors/HttpError";

export class UserService {
  static async setAdminStatus(userId: number, isAdmin: boolean) {
    const user = await User.findById(userId);
    if (!user) throw new HttpError(404, "User not found");
    const updatedUser = await User.update(userId, { isAdmin });
    return updatedUser;
  }
}