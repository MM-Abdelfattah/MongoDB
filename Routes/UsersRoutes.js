import { Router } from "express";
import {
  getUsers,
  createUser,
  getUserById,
  updateUserById,
  deleteUserById,
} from "../controllers/Users";

const router = Router();

router.get("/users/", getUsers);
router.get("/users/:id", getUserById);
router.post("/users", createUser);
router.put("/users/:id", updateUserById);
router.delete("/users/:id", deleteUserById);
export default router;
