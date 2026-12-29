
import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

import User from '../models/user';
import NotFoundError from '../errors/not-found-err';
import { JWT_SECRET } from '../config';

export const getUsers = (req: Request, res: Response, next: NextFunction) => {
  User.find({})
    .then((users) => res.send({ data: users }))
    .catch(next);
};

// Получить текущего пользователя
export const getUser = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  User.findById(req.user!._id)
    .then((user) => {
      if (!user) {
        return next(new NotFoundError('Нет пользователя с таким id'));
      }

      return res.status(200).send({ data: user });
    })
    .catch(next);
};

// Создать пользователя
export const createUser = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const {
    name = 'Alex lan',
    about = 'Developer',
    avatar = 'https://example.com/avatar.jpg',
    email,
    password,
  } = req.body;

  return bcrypt
    .hash(password, 10)
    .then((hash) => User.create({
      name,
      about,
      avatar,
      email,
      password: hash,
    }))
    .then((user) => {
      res.status(201).send({
        _id: user._id,
        name: user.name,
        about: user.about,
        avatar: user.avatar,
        email: user.email,
      });
    })
    .catch(next);
};

// Обновить имя и информацию о пользователе
export const updateUser = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { name, about } = req.body;

  User.findByIdAndUpdate(
    req.user!._id,
    { name, about },
    {
      new: true,
      runValidators: true,
    },
  )
    .then((user) => {
      if (!user) {
        return next(new NotFoundError('Пользователь не найден'));
      }

      return res.status(200).send({ data: user });
    })
    .catch(next);
};

// Обновить аватар
export const updateUserAvatar = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { avatar } = req.body;

  User.findByIdAndUpdate(
    req.user!._id,
    { avatar },
    {
      new: true,
      runValidators: true,
    },
  )
    .then((user) => {
      if (!user) {
        return next(new NotFoundError('Пользователь не найден'));
      }

      return res.status(200).send({ data: user });
    })
    .catch(next);
};

// Вход
export const login = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { email, password } = req.body;

  return User.findUserByCredentials(email, password)
    .then((user) => {
      const token = jwt.sign(
        { _id: user._id },
        JWT_SECRET,
        { expiresIn: '7d' },
      );

      res.status(200).send({ token });
    })
    .catch(next);
};
