import { accountHasOperation } from "./modules/accounts/account-has-operation.ts";
import { accountHasTransfer } from "./modules/accounts/account-has-transfer.ts";
import { createAccount } from "./modules/accounts/create-account.ts";
import { deleteAccount } from "./modules/accounts/delete-account.ts";
import { doesAccountExists } from "./modules/accounts/does-account-exists.ts";
import { readAccount } from "./modules/accounts/read-account.ts";
import { readAccounts } from "./modules/accounts/read-accounts.ts";
import { updateAccount } from "./modules/accounts/update-account.ts";

export const accounts = {
  accountHasOperation,
  accountHasTransfer,
  createAccount,
  deleteAccount,
  doesAccountExists,
  readAccount,
  readAccounts,
  updateAccount,
};

import { calculateBalances } from "./modules/balances/calculate-balances.ts";

export const balances = { calculateBalances };

import { createCategory } from "./modules/categories/create-category.ts";
import { deleteCategory } from "./modules/categories/delete-category.ts";
import { doesCategoryExists } from "./modules/categories/does-category-exists.ts";
import { readCategories } from "./modules/categories/read-categories.ts";
import { readCategory } from "./modules/categories/read-category.ts";
import { updateCategory } from "./modules/categories/update-category.ts";

export const categories = {
  createCategory,
  deleteCategory,
  doesCategoryExists,
  readCategory,
  readCategories,
  updateCategory,
};

import { createGroup } from "./modules/groups/create-group.ts";
import { deleteGroup } from "./modules/groups/delete-group.ts";
import { doesGroupExists } from "./modules/groups/does-group-exists.ts";
import { readGroup } from "./modules/groups/read-group.ts";
import { readGroups } from "./modules/groups/read-groups.ts";
import { updateGroup } from "./modules/groups/update-group.ts";

export const groups = {
  createGroup,
  deleteGroup,
  doesGroupExists,
  readGroup,
  readGroups,
  updateGroup,
};

import { createOperation } from "./modules/operations/create-operation.ts";
import { deleteOperation } from "./modules/operations/delete-operation.ts";
import { readOperation } from "./modules/operations/read-operation.ts";
import { readOperations } from "./modules/operations/read-operations.ts";
import { updateOperation } from "./modules/operations/update-operation.ts";

export const operations = {
  createOperation,
  deleteOperation,
  readOperation,
  readOperations,
  updateOperation,
};

import { createTagKey } from "./modules/tags/create-tag-key.ts";
import { createTagValue } from "./modules/tags/create-tag-value.ts";
import { deleteTagKey } from "./modules/tags/delete-tag-key.ts";
import { deleteTagValue } from "./modules/tags/delete-tag-value.ts";
import { readTagKey } from "./modules/tags/read-tag-key.ts";
import { readTagKeys } from "./modules/tags/read-tag-keys.ts";
import { readTagValue } from "./modules/tags/read-tag-value.ts";
import { readTagValues } from "./modules/tags/read-tag-values.ts";
import { updateTagKey } from "./modules/tags/update-tag-key.ts";
import { updateTagValue } from "./modules/tags/update-tag-value.ts";

export const tags = {
  createTagKey,
  createTagValue,
  deleteTagKey,
  deleteTagValue,
  readTagKey,
  readTagValue,
  readTagKeys,
  readTagValues,
  updateTagKey,
  updateTagValue,
};

import { createTransfer } from "./modules/transfers/create-transfer.ts";
import { deleteTransfer } from "./modules/transfers/delete-transfer.ts";
import { readTransfer } from "./modules/transfers/read-transfer.ts";
import { readTransfers } from "./modules/transfers/read-transfers.ts";
import { updateTransfer } from "./modules/transfers/update-transfer.ts";

export const transfers = {
  createTransfer,
  deleteTransfer,
  readTransfer,
  readTransfers,
  updateTransfer,
};

import { createUser } from "./modules/users/create-user.ts";
import { deleteUser } from "./modules/users/delete-user.ts";
import { readUser } from "./modules/users/read-user.ts";
import { readUserByUsername } from "./modules/users/read-user-by-username.ts";
import { readUsers } from "./modules/users/read-users.ts";
import { updateUser } from "./modules/users/update-user.ts";

export const users = {
  createUser,
  deleteUser,
  readUser,
  readUserByUsername,
  readUsers,
  updateUser,
};
