import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {

  if (err instanceof ZodError) {

    res.status(400).json({
      message: 'Error de validación.',
      errors: err.issues.map((e) => ({
        campo: e.path.join('.'),
        mensaje: e.message,
      })),
    });

    return;
  }

  if (err instanceof Error) {

    console.error("========== ERROR ==========");
    console.error(err);

    console.error("========== PARENT ==========");
    console.error((err as any).parent);

    console.error("========== ORIGINAL ==========");
    console.error((err as any).original);

    res.status(500).json({
      message: err.message,
      parent: (err as any).parent?.sqlMessage,
      code: (err as any).parent?.code,
      errno: (err as any).parent?.errno,
    });

    return;
  }

  res.status(500).json({
    message: 'Error desconocido.'
  });
};