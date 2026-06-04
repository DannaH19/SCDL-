import { Router } from 'express';
import { sequelize } from '../../config/database';
import { verificarToken } from '../../middlewares/auth_middleware';

const router = Router();

router.get('/', verificarToken, async (req, res) => {
  try {
    const [especialidades] = await sequelize.query('SELECT ID_especialidad, Nom_especialidad FROM especialidad ORDER BY Nom_especialidad');
    res.json(especialidades);
  } catch (e: any) {
    res.status(500).json({ message: e.message });
  }
});

export default router;