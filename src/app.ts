import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import {
  MONGODB_URI,
  CLIENT_URL,
  SERVER_PORT,
} from './config';

import userRouter from './routes/users';
import cardRouter from './routes/cards';

import { login, createUser } from './controllers/users';

import auth from './middlewares/auth';
import errorHandler from './middlewares/error-handler';

import {
  requestLogger,
  errorLogger,
} from './middlewares/loggers';

import {
  signupValidation,
  signinValidation,
} from './middlewares/validation';

const { errors } = require('celebrate');

const app = express();

// Подключаем middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
  origin: CLIENT_URL,
}));

app.use(requestLogger);

// Crash-test для проверки автоматического перезапуска через PM2
app.get('/crash-test', () => {
  setTimeout(() => {
    throw new Error('Сервер сейчас упадёт');
  }, 0);
});

// Публичные маршруты
app.post('/signup', signupValidation, createUser);
app.post('/signin', signinValidation, login);
// Защищённые маршруты
app.use(auth);

app.use('/cards', cardRouter);
app.use('/', userRouter);

// Обработка ошибок
app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

// Подключение к MongoDB и запуск сервера
mongoose.connect(MONGODB_URI)
  .then(() => {
    app.listen(SERVER_PORT, () => {
      console.log(`Server started on port ${SERVER_PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

export default app;
