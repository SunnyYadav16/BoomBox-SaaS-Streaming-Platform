import {Router} from 'express';
import {requireAuth, requireAuthAdmin} from "../middleware/auth.middleware.js";
import {
  getAllSongs,
  getFeaturedSongs, getMadeForYouSongs,
  getTrendingSongs
} from "../controllers/song.controller.js";


const router = Router();

router.get('/', requireAuth, requireAuthAdmin , getAllSongs);

router.get('/featured', getFeaturedSongs);
router.get('/trending', getTrendingSongs);
router.get('/made-for-you', getMadeForYouSongs);

export default router;