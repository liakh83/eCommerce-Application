import { OutletContextType } from './interfaces/profileInterfaces';

export const mapUserInfoToForm = (userData: OutletContextType['userData']) => ({
  email: userData.email,
  firstName: userData.firstName,
  lastName: userData.lastName,
  dateOfBirth: userData.dateOfBirth,
});

export const mapUserAddressesToForm = (userData: OutletContextType['userData']) => ({
  shippingAddressStreet: userData.addresses[0].streetName,
  shippingAddressCity: userData.addresses[0].city,
  shippingAddressPostalCode: userData.addresses[0].postalCode,
  shippingAddressCountry: userData.addresses[0].country === 'US' ? 'USA' : 'Canada',
  billingAddressStreet: userData.addresses[1].streetName,
  billingAddressCity: userData.addresses[1].city,
  billingAddressPostalCode: userData.addresses[1].postalCode,
  billingAddressCountry: userData.addresses[1].country === 'US' ? 'USA' : 'Canada',
});
