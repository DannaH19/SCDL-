import { Request, Response, NextFunction } from 'express';
import { PacienteService } from './pacientes_service';

const service = new PacienteService();

export class PacienteController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { correo, idUsuario } = req.query;
      let data;

      if (idUsuario) {
        data = await service.getByUsuario(Number(idUsuario));
        return res.json(data ? [data] : []);
      } else if (correo) {
        data = await service.getByCorreo(String(correo));
      } else {
        data = await service.getAll();
      }
      return res.json(data);
    } catch (e: any) {
      next(e);
    }
  }

  async getById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const data = await service.getById(Number(req.params.id));
      return res.json(data);
    } catch (e: any) {
      next(e);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await service.create(req.body);
      return res.status(201).json(data);
    } catch (e: any) {
      next(e);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const data = await service.update(Number(req.params.id), req.body);
      return res.json(data);
    } catch (e: any) {
      next(e);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const data = await service.delete(Number(req.params.id));
      return res.json(data);
    } catch (e: any) {
      next(e);
    }
  }
}