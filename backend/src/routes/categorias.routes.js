import { Router } from 'express';
import { categoriasController } from '../controllers/categorias.controller.js';

const router = Router();

router.get('/', categoriasController.getAll);
router.get('/:id', categoriasController.getById);
router.post('/', categoriasController.create);
router.put('/:id', categoriasController.update);
router.patch('/:id', categoriasController.update);
router.delete('/:id', categoriasController.remove);

export default router;