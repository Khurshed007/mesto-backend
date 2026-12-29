import ApiError from './api-error';

export default class UnauthorizedError extends ApiError {
  constructor(message: string) {
    super(message, 401);
  }
}
