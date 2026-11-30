import { Router } from 'express';
import  {listar,creacion} from '../controllers/reservas.controller.js'

const router = Router();

router.get('/', listar);
router.post('/',creacion)

export default router;