import {Router} from 'express';
import {requireAuth, requireAuthAdmin} from "../middleware/auth.middleware.js";
import {getStats} from "../controllers/stat.controller.js";


const router = Router();

router.get('/', requireAuth, requireAuthAdmin, getStats);


export default router;