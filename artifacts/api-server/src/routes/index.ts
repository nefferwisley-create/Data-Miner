import { Router, type IRouter } from "express";
import healthRouter from "./health";
import scriptsRouter from "./scripts";
import profileRouter from "./profile";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profileRouter);
router.use(scriptsRouter);

export default router;
