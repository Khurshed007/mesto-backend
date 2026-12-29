import ApiError from './api-error';

export default class BadRequestError extends ApiError {
  constructor(message: string) {
    super(message, 400);
  }
}
