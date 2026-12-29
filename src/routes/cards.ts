import express from 'express';
import { celebrate, Joi } from 'celebrate';

import {
  createCard,
  getCards,
  getCard,
  deleteCard,
  likeCard,
  dislikeCard,
} from '../controllers/cards';

const router = express.Router();

// Создать карточку
router.post(
  '/',
  celebrate({
    body: Joi.object().keys({
      name: Joi.string()
        .required()
        .min(2)
        .max(30),

      link: Joi.string()
        .required()
        .uri(),
    }),
  }),
  createCard,
);

// Получить все карточки
router.get('/', getCards);

// Получить одну карточку
router.get(
  '/:cardId',
  celebrate({
    params: Joi.object().keys({
      cardId: Joi.string()
        .required()
        .hex()
        .length(24),
    }),
  }),
  getCard,
);

// Удалить карточку
router.delete(
  '/:cardId',
  celebrate({
    params: Joi.object().keys({
      cardId: Joi.string()
        .required()
        .hex()
        .length(24),
    }),
  }),
  deleteCard,
);

// Поставить лайк
router.put(
  '/:cardId/likes',
  celebrate({
    params: Joi.object().keys({
      cardId: Joi.string()
        .required()
        .hex()
        .length(24),
    }),
  }),
  likeCard,
);

// Убрать лайк
router.delete(
  '/:cardId/likes',
  celebrate({
    params: Joi.object().keys({
      cardId: Joi.string()
        .required()
        .hex()
        .length(24),
    }),
  }),
  dislikeCard,
);

export default router;
