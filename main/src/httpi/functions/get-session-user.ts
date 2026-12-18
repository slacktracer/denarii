import type { GetSessionUserInput } from "../../types.ts";

export const getSessionUser = ({ request }: GetSessionUserInput) => {
  const { user } = request.session;

  if (user === undefined) {
    throw new Error("NO_SESSION_USER");
  }

  return user;
};
