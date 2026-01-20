import { Router } from "express";
import {
  UserSignup,
  UserCreateOrUpdate,
  GetUserByEmail,
  GetUserByPK,
} from "./user.service.js";

const UserRouter = Router();

// UserRouter.get("/users", getUsers);

UserRouter.post("/signup", UserSignup);
UserRouter.put("/:id", UserCreateOrUpdate);
UserRouter.get("/ByEmail", GetUserByEmail);
UserRouter.get("/:id", GetUserByPK);

export default UserRouter;
