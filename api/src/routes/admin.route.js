import {Router} from 'express';
import {
  checkAdmin,
  createAlbum,
  createSong, deleteAlbum,
  deleteSong
} from "../controllers/admin.controller.js";
import {requireAuth, requireAuthAdmin} from "../middleware/auth.middleware.js";


const router = Router();
router.use(requireAuth, requireAuthAdmin);

router.get("/check", checkAdmin)

router.post('/songs', createSong);
router.delete('/songs/:id', deleteSong);

router.post('/albums', createAlbum);
router.delete('/albums/:id',   deleteAlbum);


export default router;