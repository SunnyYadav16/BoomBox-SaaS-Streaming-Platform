import {Router} from 'express';
import {
  authLogin,
  authLogout, authMe,
  authRegister
} from "../controllers/auth.controller.js";
import {requireAuth} from "../middleware/auth.middleware.js";

const router = Router();

// router.get('/', (req, res) => {
//   res.status(200).send('Auth Route with GET');
// })


router.get('/me', requireAuth, authMe);
router.post("/register", authRegister);
router.post("/login", authLogin);
router.post("/logout", requireAuth, authLogout);

export default router;