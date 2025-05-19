export interface SignUpUserFull {
  userInfData: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    dateOfBirth: string;
    addresses: [
      {
        streetName: string;
        city: string;
        postalCode: string;
        country: string;
      },
      {
        streetName: string;
        city: string;
        postalCode: string;
        country: string;
      },
    ];
  };
  userInfIsShippingDefault: {
    defaultShippingAddress?: number;
  };
  userInfIsBillingDefault: {
    defaultBillingAddress?: number;
  };
  token: string;
}
