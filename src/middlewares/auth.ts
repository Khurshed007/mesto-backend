
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

import { JWT_SECRET } from '../config';
import UnauthorizedError from '../errors/unauthorized-err';

export default (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(
      new UnauthorizedError('Необходима авторизация'),
    );
  }

  // Извлекаем токен
  const token = authorization.replace('Bearer ', '');

  let payload: { _id: string };

  try {
    payload = jwt.verify(
      token,
      JWT_SECRET,
    ) as { _id: string };
  } catch {
    return next(
      new UnauthorizedError('Необходима авторизация'),
    );
  }

  req.user = payload;
  return next();
};
