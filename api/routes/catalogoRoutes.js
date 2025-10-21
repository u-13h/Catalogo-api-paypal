import express from 'express';
import { compra, obtenerProductos, orden, ver, token} from '../controllers/catalogoController.js';
const router=express.Router();

router.get('/productos',obtenerProductos);
router.post('/compra',compra);
router.post('/orden',orden);
router.post('/token',token);
router.get('/ver',ver);
export default router;


