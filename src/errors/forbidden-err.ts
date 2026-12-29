import ApiError from './api-error';

export default class ForbiddenError extends ApiError {
  constructor(message: string) {
    super(message, 403);
  }
}
