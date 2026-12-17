export const tryCatch = async <TArgs extends unknown[], TResult>(
  asyncFunction: (...args: TArgs) => Promise<TResult>,
  ...parameters: TArgs
): Promise<TResult | Error> => {
  try {
    const result = await asyncFunction(...parameters);

    return result;
  } catch (error) {
    if (error instanceof Error) {
      return error;
    }

    return new Error(error as string);
  }
};
