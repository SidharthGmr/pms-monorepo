// Note: Our custom error extends from Error, so we can throw this error as an exception.
export default class CustomError extends Error {
  message!: string;
  status!: number;
  additionalInfo!: any;
  /** Machine-readable code echoed in CustomResponse.errorCode so clients can branch without parsing the message. */
  errorCode?: string | undefined;

  constructor(message: string, status: number = 500, additionalInfo: any = undefined, errorCode?: string) {
    super(message);
    this.message = message;
    this.status = status;
    this.additionalInfo = additionalInfo;
    this.errorCode = errorCode;
  }
}
