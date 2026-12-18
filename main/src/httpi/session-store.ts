import RedisStore from "connect-redis";

import { redisClient } from "../persistence/connect.ts";

export const sessionStore = new RedisStore({ client: redisClient });
