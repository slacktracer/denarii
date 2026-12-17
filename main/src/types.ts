export type accountHasOperationParameter = {
  accountID: string;
};

export type accountHasTransferParameter = {
  accountID: string;
};

export type calculateBalancesParameter = {
  userID: string;
};

export type createAccountParameter = {
  data: { initialAmount: number; name: string };
  userID: string;
};

export type createCategoryParameter = {
  data: { groupID: string; name: string };
  userID: string;
};

export type createGroupParameter = {
  data: { name: string };
  userID: string;
};

export type createOperationParameter = {
  data: {
    accountID: string;
    amount: number;
    amountPerUnit: number;
    at: Date;
    atTimezone: string;
    categoryID: string;
    comments: string;
    confirmed: boolean;
    createdAtTimezone: string;
    operationID: string;
    type: string;
    unitCount: number;
  };
  userID: string;
};

export type createTagKeyParameter = {
  data: { name: string };
  userID: string;
};

export type createTagValueParameter = {
  data: { name: string };
  userID: string;
};

export type createTransferParameter = {
  data: {
    amount: number;
    at: Date;
    atTimezone: string;
    comments: string;
    confirmed: boolean;
    createdAtTimezone: string;
    fromAccountID: string;
    toAccountID: string;
    transferID: string;
  };
  userID: string;
};

export type createUserParameter = {
  data: {
    email: string;
    password: string;
    username: string;
  };
};

export type deleteAccountParameter = {
  accountID: string;
  userID: string;
};

export type deleteCategoryParameter = {
  categoryID: string;
  userID: string;
};

export type deleteGroupParameter = {
  groupID: string;
  userID: string;
};

export type deleteOperationParameter = {
  operationID: string;
  userID: string;
};

export type deleteTagKeyParameter = {
  tagKeyID: string;
  userID: string;
};

export type deleteTagValueParameter = {
  tagValueID: string;
  userID: string;
};

export type deleteTransferParameter = {
  transferID: string;
  userID: string;
};

export type deleteUserParameter = {
  userID: string;
};

export type doesAccountExistsParameter = {
  accountID: string;
  userID: string;
};

export type doesCategoryExistsParameter = {
  categoryID: string;
  userID: string;
};

export type doesGroupExistsParameter = {
  groupID: string;
  userID: string;
};

export type loginParameter = {
  password: string;
  username: string;
};

export type readAccountParameter = {
  accountID: string;
  userID: string;
};

export type readAccountsParameter = {
  userID: string;
};

export type readCategoryParameter = {
  categoryID: string;
  userID: string;
};

export type readCategoriesParameter = {
  userID: string;
};

export type readGroupParameter = {
  groupID: string;
  userID: string;
};

export type readGroupsParameter = {
  userID: string;
};

export type readOperationParameter = {
  operationID: string;
  userID: string;
};

export type readOperationsParameter = {
  from: unknown;
  to: unknown;
  userID: string;
};

export type readTagKeyParameter = {
  tagKeyID: string;
  userID: string;
};

export type readTagKeysParameter = {
  userID: string;
};

export type readTagValueParameter = {
  tagValueID: string;
  userID: string;
};

export type readTagValuesParameter = {
  userID: string;
};

export type readTransferParameter = {
  transferID: string;
  userID: string;
};

export type readTransfersParameter = {
  from: unknown;
  to: unknown;
  userID: string;
};

export type readUserParameter = {
  userID: string;
};

export type readUserByUsernameParameter = {
  username: string;
};

export type sessionUser = {
  createdAt: Date;
  createdAtTimezone: string;
  deleted: boolean;
  email: string;
  secret: string;
  updatedAt: Date | null;
  updatedAtTimezone: string;
  userID: string;
  username: string;
};

export type updateAccountParameter = {
  accountID: string;
  data: { initialAmount?: number; name?: string };
  userID: string;
};

export type updateCategoryParameter = {
  categoryID: string;
  data: { groupID?: string; name?: string };
  userID: string;
};

export type updateGroupParameter = {
  data: { name?: string };
  groupID: string;
  userID: string;
};

export type updateOperationParameter = {
  data: {
    accountID?: string;
    amount?: number;
    amountPerUnit?: number;
    at?: Date;
    atTimezone?: string;
    categoryID?: string;
    comments?: string;
    confirmed?: boolean;
    createdAtTimezone?: string;
    type?: string;
    unitCount?: number;
    updatedAt?: Date;
    updatedAtTimezone?: string;
  };
  operationID: string;
  userID: string;
};

export type updateTagKeyParameter = {
  data: { name?: string };
  tagKeyID: string;
  userID: string;
};

export type updateTagValueParameter = {
  data: { name?: string };
  tagValueID: string;
  userID: string;
};

export type updateTransferParameter = {
  data: {
    amount?: number;
    at?: Date;
    atTimezone?: string;
    comments?: string;
    confirmed?: boolean;
    createdAtTimezone?: string;
    fromAccountID?: string;
    toAccountID?: string;
    updatedAt?: Date;
    updatedAtTimezone?: string;
  };
  transferID: string;
  userID: string;
};

export type updateUserParameter = {
  data: {
    email?: string;
    password?: string;
    userID: string;
    username?: string;
  };
};
