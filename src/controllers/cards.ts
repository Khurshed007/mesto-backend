import { Request, Response, NextFunction } from 'express';
import Card from '../models/card';
import NotFoundError from '../errors/not-found-err';
import ForbiddenError from '../errors/forbidden-err';

// Получить все карточки
export const getCards = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  Card.find({})
    .then((cards) => {
      res.send({
        data: cards,
      });
    })
    .catch(next);
};

// Получить одну карточку
export const getCard = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  Card.findById(req.params.cardId)
    .then((card) => {
      if (!card) {
        return next(new NotFoundError('Карточка не найдена'));
      }

      return res.send({
        data: card,
      });
    })
    .catch(next);
};

// Создать карточку
export const createCard = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { name, link } = req.body;

  Card.create({
    name,
    link,
    owner: req.user!._id,
  })
    .then((card) => {
      res.status(201).send({
        data: card,
      });
    })
    .catch(next);
};

// Удалить карточку
export const deleteCard = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const card = await Card.findById(req.params.cardId);

    if (!card) {
      return next(new NotFoundError('Карточка не найдена'));
    }

    if (card.owner.toString() !== req.user!._id) {
      return next(new ForbiddenError('Нельзя удалить чужую карточку'));
    }

    const deletedCard = await Card.findByIdAndDelete(req.params.cardId);

    return res.send({
      data: deletedCard,
    });
  } catch (err) {
    return next(err);
  }
};

// Поставить лайк
export const likeCard = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    {
      $addToSet: {
        likes: req.user!._id,
      },
    },
    {
      new: true,
    },
  )
    .then((card) => {
      if (!card) {
        return next(new NotFoundError('Карточка не найдена'));
      }

      return res.send({
        data: card,
      });
    })
    .catch(next);
};

// Убрать лайк
export const dislikeCard = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    {
      $pull: {
        likes: req.user!._id,
      },
    },
    {
      new: true,
    },
  )
    .then((card) => {
      if (!card) {
        return next(new NotFoundError('Карточка не найдена'));
      }

      return res.send({
        data: card,
      });
    })
    .catch(next);
};
