export type createAccountTypes = {
  fullName: string;
  email: string;
  phone: string;
  institutionName: string;
  institutionType: string;
  country: string;
  institutionLogo: string;
  password: string;
  confirmPassword: string;
  recoveryEmail: string;
  recoveryPhone: string;
};

export type signInType = {
  email: string;
  password: string;
};

export type UserData = {
  institution: {
    id: string;
    name: string;
    type: string;
    country: string;
    logo: string | null;
  };
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
  };
};

export type SignInResponse = {
  message: string;
  data: UserData;
};

export type forgotPasswordType = {
  email: string;
};

export type newPasswordTypes = {
  password: string;
  confirmPassword: string;
};

export type newPasswordRequestTypes = newPasswordTypes & {
  token: string;
};
