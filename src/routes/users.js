import { Router } from "express";
import * as users from "../controllers/usersController.js";

const router = Router();

router.get("/", users.list);
router.get("/:id", users.get);
router.post("/", users.create);
router.put("/:id", users.replace);
router.patch("/:id", users.update);
router.delete("/:id", users.removeUser);

export default router;