import { Router } from "express";
import{ login ,register} from "../controller/user.controler.js";

const router=Router();
router.route("/login").post(login);
router.route("/register").post(register);
router.route("/add_to_activity");
router.route("/add_all_activity");

export default router;