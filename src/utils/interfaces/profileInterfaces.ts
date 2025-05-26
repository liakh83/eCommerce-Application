export interface UserData {
  id: string;
  version: 1;
  createdAt: string;
  lastModifiedAt: string;
  lastModifiedBy: {
    clientId: string;
    isPlatformClient: boolean;
  };
  createdBy: {
    clientId: string;
    isPlatformClient: boolean;
  };
  email: string;
  dateOfBirth: string;
  firstName: string;
  lastName: string;
  password: string;
  addresses: [
    {
      city: string;
      country: string;
      id: string;
      postalCode: string;
      streetName: string;
    },
    {
      city: string;
      country: string;
      id: string;
      postalCode: string;
      streetName: string;
    },
  ];
  shippingAddressIds: string[];
  billingAddressIds: string[];
  isEmailVerified: boolean;
  stores: string[];
  authenticationMode: string;
}

export interface OutletContextType {
  userData: UserData;
  token: string;
  refetch: () => void;
}
