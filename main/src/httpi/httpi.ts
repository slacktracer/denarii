import expressSession from "express-session";

import type { SessionUser } from "../types.ts";
import { createExpressApplication } from "./create-express-application.ts";
import { createRouter as createAccountsRouter } from "./modules/accounts/create-router.ts";
import { createRouter as createAuthenticationRouter } from "./modules/authentication/create-router.ts";
import { isSessionSet } from "./modules/authentication/middleware/is-session-set.ts";
import { createRouter as createBalancesRouter } from "./modules/balances/create-router.ts";
import { createRouter as createCategoriesRouter } from "./modules/categories/create-router.ts";
import { createRouter as createGroupsRouter } from "./modules/groups/create-router.ts";
import { createRouter as createOperationsRouter } from "./modules/operations/create-router.ts";
import { createRouter as createTagsRouter } from "./modules/tags/create-router.ts";
import { createRouter as createTransfersRouter } from "./modules/transfers/create-router.ts";
import { createRouter as createUsersRouter } from "./modules/users/create-router.ts";
import { print } from "./objects/print.ts";
import { sessionStore } from "./session-store.ts";

declare module "express-session" {
  interface SessionData {
    user?: SessionUser;
  }
}

const sessionSecret = process.env.SESSION_SECRET;

if (sessionSecret === undefined) {
  print.error("NO_SESSION_SECRET");

  process.exit(1);
}

export const expressApplication = await createExpressApplication();

expressApplication.use(
  expressSession({
    cookie: {
      maxAge: Number(process.env.DEFAULT_SESSION_DURATION_IN_SECONDS) * 1000,
    },
    resave: false,
    saveUninitialized: false,
    secret: sessionSecret,
    store: sessionStore,
  }),
);

const accountsRouter = createAccountsRouter();
const authenticationRouter = createAuthenticationRouter();
const balancesRouter = createBalancesRouter();
const categoriesRouter = createCategoriesRouter();
const groupsRouter = createGroupsRouter();
const tagsRouter = createTagsRouter();
const transfersRouter = createTransfersRouter();
const operationsRouter = createOperationsRouter();
const usersRouter = createUsersRouter();

expressApplication.use("/accounts", isSessionSet, accountsRouter);
expressApplication.use("/authentication", authenticationRouter);
expressApplication.use("/balances", isSessionSet, balancesRouter);
expressApplication.use("/categories", isSessionSet, categoriesRouter);
expressApplication.use("/groups", isSessionSet, groupsRouter);
expressApplication.use("/operations", isSessionSet, operationsRouter);
expressApplication.use("/tags", isSessionSet, tagsRouter);
expressApplication.use("/transfers", isSessionSet, transfersRouter);
expressApplication.use("/users", usersRouter);
