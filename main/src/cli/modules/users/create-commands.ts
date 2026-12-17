import type { Command } from "commander";

import { users } from "../../../persistence/persistence.js";
import { print } from "../../objects/print.js";

const { createUser, deleteUser, readUser, readUsers, updateUser } = users;

export const createCommands = ({ program }: { program: Command }) => {
  const usersCommand = program.command("users");

  usersCommand
    .command("create")
    .requiredOption("-d, --data <data>")
    .action(async (options: { data: string }) => {
      const data = JSON.parse(options.data);

      const user = JSON.stringify(await createUser({ data }), null, 2);

      print.info(user);
    });

  usersCommand
    .command("delete")
    .requiredOption("--userID <id>")
    .action(async (options: { userID: string }) => {
      const { userID } = options;

      await deleteUser({ userID });

      print.info(`User ${userID} deleted.`);
    });

  usersCommand
    .command("read")
    .option("--id <id>")
    .action(async (options: { id?: string; userID?: string }) => {
      const { userID } = options;

      if (userID) {
        const user = await readUser({ userID });

        print.info(user);

        return;
      }

      const users = await readUsers();

      print.table(users);
    });

  usersCommand
    .command("update")
    .requiredOption("-d, --data <data>")
    .action(async (options: { data: string }) => {
      const data = JSON.parse(options.data);

      const user = JSON.stringify(await updateUser({ data }), null, 2);

      print.info(user);
    });

  return usersCommand;
};
