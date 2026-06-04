import { Router } from 'express';
import { EpsController } from './eps_controller';
import { validate } from '../../middlewares/validate_middleware';
import { verificarToken, verificarRol } from '../../middlewares/auth_middleware';
import { createEpsSchema, updateEpsSchema } from './eps_schema';

const router = Router();
const ctrl   = new EpsController();

router.get('/',       verificarToken,                          ctrl.getAll.bind(ctrl));
router.get('/:id',    verificarToken,                          ctrl.getById.bind(ctrl));
router.post('/',      verificarToken, verificarRol(1, 2),      validate(createEpsSchema), ctrl.create.bind(ctrl));
router.put('/:id',    verificarToken, verificarRol(1, 2),      validate(updateEpsSchema), ctrl.update.bind(ctrl));
router.delete('/:id', verificarToken, verificarRol(1),         ctrl.delete.bind(ctrl));

export default router;