import type { Request } from "express";

export type AccountHasOperationInput = {
  accountID: string;
};

export type AccountHasTransferInput = {
  accountID: string;
};

export type CalculateBalancesInput = {
  userID: string;
};

export type CreateAccountBody = CreateAccountInput["data"];

export type CreateAccountInput = {
  data: { initialAmount: number; name: string };
  userID: string;
};

export type CreateCategoryBody = CreateCategoryInput["data"];

export type CreateCategoryInput = {
  data: { groupID: string; name: string };
  userID: string;
};

export type CreateGroupBody = CreateGroupInput["data"];

export type CreateGroupInput = {
  data: { name: string };
  userID: string;
};

export type CreateOperationBody = CreateOperationInput["data"];

export type CreateOperationInput = {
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
    operationID?: string | undefined;
    type: string;
    unitCount: number;
  };
  userID: string;
};

export type CreateTagKeyBody = CreateTagKeyInput["data"];

export type CreateTagKeyInput = {
  data: { name: string };
  userID: string;
};

export type CreateTagValueBody = CreateTagValueInput["data"];

export type CreateTagValueInput = {
  data: { name: string };
  userID: string;
};

export type CreateTransferBody = CreateTransferInput["data"];

export type CreateTransferInput = {
  data: {
    amount: number;
    at: Date;
    atTimezone: string;
    comments: string;
    confirmed: boolean;
    createdAtTimezone: string;
    fromAccountID: string;
    toAccountID: string;
    transferID?: string | undefined;
  };
  userID: string;
};

export type CreateUserBody = CreateUserInput["data"];

export type CreateUserInput = {
  data: {
    email: string;
    password: string;
    username: string;
  };
};

export type DefinedEntries<T> = {
  [K in keyof T]?: Exclude<T[K], undefined>;
};

export type DeleteAccountInput = {
  accountID: string;
  userID: string;
};

export type DeleteCategoryInput = {
  categoryID: string;
  userID: string;
};

export type DeleteGroupInput = {
  groupID: string;
  userID: string;
};

export type DeleteOperationInput = {
  operationID: string;
  userID: string;
};

export type DeleteTagKeyInput = {
  tagKeyID: string;
  userID: string;
};

export type DeleteTagValueInput = {
  tagValueID: string;
  userID: string;
};

export type DeleteTransferInput = {
  transferID: string;
  userID: string;
};

export type DeleteUserInput = {
  userID: string;
};

export type DoesAccountExistsInput = {
  accountID: string;
  userID: string;
};

export type DoesCategoryExistsInput = {
  categoryID: string;
  userID: string;
};

export type DoesGroupExistsInput = {
  groupID: string;
  userID: string;
};

export type FilterOutUndefinedEntriesInput<T> = {
  object: T;
};

export type GetSessionUserInput = {
  request: Request;
};

export type ItemsSumBySomePropertyInput = {
  list: ({ amount: number } & Record<string, string | number>)[];
  property: string;
};

export type LoginInput = {
  password: string;
  username: string;
};

export type ReadAccountInput = {
  accountID: string;
  userID: string;
};

export type ReadAccountsInput = {
  userID: string;
};

export type ReadCategoriesInput = {
  userID: string;
};

export type ReadCategoryInput = {
  categoryID: string;
  userID: string;
};

export type ReadGroupInput = {
  groupID: string;
  userID: string;
};

export type ReadGroupsInput = {
  userID: string;
};

export type ReadOperationInput = {
  operationID: string;
  userID: string;
};

export type ReadOperationsInput = {
  datetimeRange: (Date | undefined)[];
  userID: string;
};

export type ReadOperationsQueryInput = {
  from: string | undefined;
  to: string | undefined;
  userID: string;
};

export type ReadTagKeyInput = {
  tagKeyID: string;
  userID: string;
};

export type ReadTagKeysInput = {
  userID: string;
};

export type ReadTagValueInput = {
  tagValueID: string;
  userID: string;
};

export type ReadTagValuesInput = {
  userID: string;
};

export type ReadTransferInput = {
  transferID: string;
  userID: string;
};

export type ReadTransfersInput = {
  datetimeRange: (Date | undefined)[];
  userID: string;
};

export type ReadTransfersQueryInput = {
  from: string | undefined;
  to: string | undefined;
  userID: string;
};

export type ReadUserByUsernameInput = {
  username: string;
};

export type ReadUserInput = {
  userID: string;
};

export type SessionUser = {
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

export type UpdateAccountBody = UpdateAccountInput["data"];

export type UpdateAccountInput = {
  accountID: string;
  data: { initialAmount?: number; name?: string };
  userID: string;
};

export type UpdateCategoryBody = UpdateCategoryInput["data"];

export type UpdateCategoryInput = {
  categoryID: string;
  data: { groupID?: string; name?: string };
  userID: string;
};

export type UpdateGroupBody = UpdateGroupInput["data"];

export type UpdateGroupInput = {
  data: { name?: string };
  groupID: string;
  userID: string;
};

export type UpdateOperationBody = UpdateOperationInput["data"];

export type UpdateOperationInput = {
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

export type UpdateTagKeyBody = UpdateTagKeyInput["data"];

export type UpdateTagKeyInput = {
  data: { name?: string };
  tagKeyID: string;
  userID: string;
};

export type UpdateTagValueBody = UpdateTagValueInput["data"];

export type UpdateTagValueInput = {
  data: { name?: string };
  tagValueID: string;
  userID: string;
};

export type UpdateTransferBody = UpdateTransferInput["data"];

export type UpdateTransferInput = {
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

export type UpdateUserBody = Omit<UpdateUserInput["data"], "userID">;

export type UpdateUserInput = {
  data: {
    email?: string;
    password?: string;
    userID: string;
    username?: string;
  };
};

export type ValidateCategoryRelatedEntitiesInput = {
  groupID?: string | undefined;
  userID: string;
};

export type ValidateOperationRelatedEntitiesInput = {
  accountID?: string | undefined;
  categoryID?: string | undefined;
  userID: string;
};

export type ValidateTransferRelatedEntitiesInput = {
  fromAccountID?: string | undefined;
  toAccountID?: string | undefined;
  userID: string;
};
