import {Router} from 'express';
import {requireAuth} from "../middleware/auth.middleware.js";
import {
  deleteUserAccount,
  getAllUsers,
  getMessages,
  getUserProfileData,
  updateUserData,
  uploadProfileImage
} from "../controllers/user.controller.js";

const router = Router();

router.get('/', requireAuth, getAllUsers);
router.get('/messages/:userId', requireAuth, getMessages);

router.get('/user-profile', requireAuth, getUserProfileData)
router.patch('/user-profile', requireAuth, updateUserData)
router.delete('/user-profile', requireAuth, deleteUserAccount)

router.post('/uploadProfileImage', uploadProfileImage)

export default router;

