import ApiError from './api-error';

export default class InternalServerError extends ApiError {
  constructor(message: string) {
    super(message, 500);
  }
}
