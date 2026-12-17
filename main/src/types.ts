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

export type createUserParameter = {
  data: {
    email: string;
    password: string;
    username: string;
  };
};

export type loginParameter = {
  password: string;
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
