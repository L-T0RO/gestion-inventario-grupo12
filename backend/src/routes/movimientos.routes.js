import { Router } from 'express';
import movimientosController from '../controllers/movimientos.controller.js';

const router = Router();

router.get('/resumen/alertas', movimientosController.getAlertasYResumen);
router.get('/', movimientosController.getMovimientos);
router.get('/:id', movimientosController.getMovimientoById);
router.post('/', movimientosController.createMovimiento);
router.put('/:id', movimientosController.updateMovimiento);
router.patch('/:id', movimientosController.updateMovimiento);
router.delete('/:id', movimientosController.deleteMovimiento);

export default router;