import {Router} from 'express';
import {serverPing} from "../controllers/server.controller.js";

const router = Router();

router.get("/ping", serverPing);


export default router;