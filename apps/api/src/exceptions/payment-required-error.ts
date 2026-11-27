import CustomError from './custom-error';

// 402 is deliberate: the web client auto-refreshes on 401 and leaves 403 to callers,
// so an expired plan needs a status neither of those paths claims.
export default class PaymentRequiredError extends CustomError {
  constructor(message: string, errorCode: string = 'PLAN_EXPIRED') {
    super(message, 402, undefined, errorCode);
  }
}
