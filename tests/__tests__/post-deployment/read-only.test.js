// Post-deployment checks: read-only requests against the deployed API.
// Nothing is written to the database; login only creates a session in Redis.

import { afterAll, beforeAll, describe, expect, test } from "vitest";

import { baseURL, get, login, logout } from "../../functions/deployed-api.js";

const uuid = expect.stringMatching(/^[0-9a-f-]{36}$/);

const to = new Date();
const from = new Date(to.getTime() - 90 * 24 * 60 * 60 * 1000);
const range = `from=${from.toISOString()}&to=${to.toISOString()}`;

let user;

beforeAll(async () => {
  user = await login();
});

afterAll(async () => {
  await logout();
});

// GET the list, then GET its first item by ID (if there is one).
const listAndItem = ({ idKey, listPath, itemPath = listPath, shape }) => {
  test(`GET ${listPath}`, async () => {
    const { body, status } = await get(listPath);

    expect(status).toEqual(200);
    expect(Array.isArray(body)).toBe(true);

    for (const item of body) {
      expect(item).toEqual(expect.objectContaining(shape));
    }

    if (body.length > 0) {
      const first = body[0];
      const item = await get(`${itemPath}/${first[idKey]}`);

      expect(item.status).toEqual(200);
      expect(item.body[idKey]).toEqual(first[idKey]);
    }
  });
};

describe("deployed API (read-only)", () => {
  test("GET /healthz: database and kv are up", async () => {
    const { body, status } = await get("/healthz");

    expect(status).toEqual(200);
    expect(body).toEqual(expect.objectContaining({ database: true, kv: true }));
  });

  test("login returned the user, without the password", () => {
    expect(user).toEqual(
      expect.objectContaining({ userID: uuid, username: expect.any(String) }),
    );
    expect(user).not.toHaveProperty("password");
  });

  test("GET /accounts without a session is refused", async () => {
    const response = await fetch(`${baseURL}/accounts`);

    expect(response.status).toEqual(401);
  });

  listAndItem({
    idKey: "accountID",
    listPath: "/accounts",
    shape: { accountID: uuid, name: expect.any(String) },
  });

  listAndItem({
    idKey: "groupID",
    listPath: "/groups",
    shape: { groupID: uuid, name: expect.any(String) },
  });

  listAndItem({
    idKey: "categoryID",
    listPath: "/categories",
    shape: {
      categoryID: uuid,
      group: expect.objectContaining({ groupID: uuid }),
      name: expect.any(String),
    },
  });

  listAndItem({
    idKey: "tagKeyID",
    listPath: "/tags/keys",
    shape: { name: expect.any(String), tagKeyID: uuid },
  });

  listAndItem({
    idKey: "tagValueID",
    listPath: "/tags/values",
    shape: { name: expect.any(String), tagValueID: uuid },
  });

  listAndItem({
    idKey: "operationID",
    itemPath: "/operations",
    listPath: `/operations?${range}`,
    shape: {
      account: expect.objectContaining({ accountID: uuid }),
      amount: expect.any(Number),
      category: expect.objectContaining({
        categoryID: uuid,
        group: expect.objectContaining({ groupID: uuid }),
      }),
      operationID: uuid,
    },
  });

  listAndItem({
    idKey: "transferID",
    itemPath: "/transfers",
    listPath: `/transfers?${range}`,
    shape: {
      amount: expect.any(Number),
      fromAccount: expect.objectContaining({ accountID: uuid }),
      toAccount: expect.objectContaining({ accountID: uuid }),
      transferID: uuid,
    },
  });

  test("GET /balances: one integer total per account", async () => {
    const accounts = await get("/accounts");
    const { body, status } = await get("/balances");

    expect(status).toEqual(200);
    expect(body).toHaveLength(accounts.body.length);

    for (const balance of body) {
      expect(balance).toEqual({
        accountID: uuid,
        name: expect.any(String),
        total: expect.any(Number),
      });
      expect(Number.isInteger(balance.total)).toBe(true);
    }
  });
});
