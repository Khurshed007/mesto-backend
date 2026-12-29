import { ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';
import ApiError from '../errors/api-error';
import ConflictError from '../errors/conflict-err';
import InternalServerError from '../errors/internal-server-err';

const errorHandler: ErrorRequestHandler = (err, req, res) => {
  // Email уже существует
  if (err.code === 11000) {
    const error = new ConflictError(
      'Пользователь с таким email уже существует',
    );

    res.status(error.statusCode).send({
      message: error.message,
    });
    return;
  }

  // Некорректный MongoDB ID
  if (err.name === 'CastError') {
    res.status(400).send({
      message: 'Некорректный ID',
    });
    return;
  }

  // Ошибки Celebrate
  if (err.status === 400) {
    res.status(400).send({
      message: err.message,
    });
    return;
  }

  // Наши классы ошибок
  if (err instanceof ApiError) {
    res.status(err.statusCode).send({
      message: err.message,
    });
    return;
  }

  // Ошибки валидации Mongoose
  if (err instanceof mongoose.Error.ValidationError) {
    res.status(400).send({
      message: err.message,
    });
    return;
  }

  // Все остальные ошибки
  const error = new InternalServerError(
    'На сервере произошла ошибка',
  );

  res.status(error.statusCode).send({
    message: error.message,
  });
};

export default errorHandler;
