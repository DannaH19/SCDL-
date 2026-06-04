import { Request, Response, NextFunction } from 'express';
import { EpsService } from './eps_service';

const service = new EpsService();

export class EpsController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await service.getAll();
      res.json(data);
    } catch (e) { next(e); }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await service.getById(Number(req.params.id));
      res.json(data);
    } catch (e) { next(e); }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await service.create(req.body);
      res.status(201).json(data);
    } catch (e) { next(e); }
  }

  async update(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {

    console.log(
      "PARAM ID:",
      req.params.id
    );

    console.log(
      "BODY:",
      req.body
    );

    res.json(
      await service.update(
        +req.params.id,
        req.body
      )
    );

  } catch (e) {
    console.error(
      "ERROR UPDATE EPS:",
      e
    );

    next(e);
  }
}

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await service.delete(Number(req.params.id));
      res.json(data);
    } catch (e) { next(e); }
  }
}