import request from "supertest";

export const getServer = async () => {
  const { expressApplication } = await import("../../main/src/httpi/httpi.ts");

  const server = request(expressApplication);

  return server;
};
