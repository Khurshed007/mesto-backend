import express from 'express';
import { celebrate, Joi } from 'celebrate';

import {
  getUsers,
  getUser,
  updateUser,
  updateUserAvatar,
} from '../controllers/users';

const router = express.Router();

// Получить всех пользователей
router.get('/users', getUsers);

// Получить текущего пользователя
router.get('/users/me', getUser);

// Обновить имя и информацию о себе
router.patch(
  '/users/me',
  celebrate({
    body: Joi.object().keys({
      name: Joi.string().required().min(2).max(30),
      about: Joi.string().required().min(2).max(200),
    }),
  }),
  updateUser,
);

// Обновить аватар
router.patch(
  '/users/me/avatar',
  celebrate({
    body: Joi.object().keys({
      avatar: Joi.string().required().uri(),
    }),
  }),
  updateUserAvatar,
);

export default router;
