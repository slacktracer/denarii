export class CustomError extends Error {
  public data: { id: symbol };

  constructor(
    data: { id: symbol },
    ...params: ConstructorParameters<typeof Error>
  ) {
    super(...params);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, CustomError);
    }

    this.data = data ?? {};
    this.name = "CustomError";
  }
}
