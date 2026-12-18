import { Command } from "commander";

import { createCommands as createAccountsCommands } from "./modules/accounts/create-commands.ts";
import { createCommands as createBalancesCommands } from "./modules/balances/create-commands.ts";
import { createCommands as createOperationsCommands } from "./modules/operations/create-commands.ts";
import { createCommands as createTransfersCommands } from "./modules/transfers/create-commands.ts";
import { createCommands as createUsersCommands } from "./modules/users/create-commands.ts";

const program = new Command();

createAccountsCommands({ program });
createBalancesCommands({ program });
createOperationsCommands({ program });
createTransfersCommands({ program });
createUsersCommands({ program });

program.version("1.0.0");
program.parse(process.argv);
