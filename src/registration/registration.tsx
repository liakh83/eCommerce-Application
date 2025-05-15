import * as React from 'react';
import './registration.css';
import { Box, TextField, Button, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const currencies = [{ value: 'USA' }, { value: 'Canada' }];
const registrationParameters = (country: any) =>
  z.object({
    email: z.string().email(),
    firstName: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё]+$/),
    lastName: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё]+$/),
    password: z.string().min(8).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/),
    dateOfBirth: z.string().refine((date) => {
      const birthday = new Date(date);
      const age = new Date().getFullYear() - birthday.getFullYear();
      return age >= 13;
    }),
    street: z.string().min(1),
    city: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё\s]+$/),
    postalCode:
      country === 'USA'
        ? z.string().regex(/^\d+$/, 'Должны быть только цифры')
        : z.string().regex(/^[a-zA-Z]+$/, 'Должны быть только строки'),
    country: z.string(),
  });
export default function RegistrationForm() {
  const [country, setCountry] = useState('USA');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onChange',
    resolver: zodResolver(registrationParameters(country)),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <Box
      component="form"
      className="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
      onSubmit={handleSubmit(onSubmit)}
    >
      <TextField
        id="email"
        className="email"
        label="Email Address"
        variant="outlined"
        {...register('email')}
        error={!!errors.email}
        helperText={errors.email ? `Incorrect email address.` : ''}
      />
      <TextField
        id="first-name"
        className="first-name"
        label="First Name"
        variant="outlined"
        {...register('firstName')}
        error={!!errors.firstName}
        helperText={
          errors.firstName
            ? 'The first name must contain at least one character and must not contain any special characters or numbers.'
            : ''
        }
      />
      <TextField
        id="last-name"
        className="last-name"
        label="Last Name"
        variant="outlined"
        {...register('lastName')}
        error={!!errors.lastName}
        helperText={
          errors.lastName
            ? 'The last name must contain at least one character and must not contain any special characters or numbers.'
            : ''
        }
      />
      <TextField
        id="password"
        className="password"
        label="Password"
        variant="outlined"
        {...register('password')}
        error={!!errors.password}
        helperText={
          errors.password
            ? 'The password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one digit.'
            : ''
        }
      />
      <TextField
        id="dateOfBirth"
        className="dateOfBirth"
        type="date"
        variant="outlined"
        {...register('dateOfBirth')}
        error={!!errors.dateOfBirth}
        helperText={errors.dateOfBirth ? 'The user must be 13 years old or older' : ''}
      />
      <TextField
        id="street"
        className="street"
        label="Street"
        variant="outlined"
        {...register('street')}
        error={!!errors.street}
        helperText={errors.street ? 'The street must contain at least one character.' : ''}
      />
      <TextField
        id="city"
        className="city"
        label="City"
        variant="outlined"
        {...register('city')}
        error={!!errors.city}
        helperText={
          errors.city
            ? 'The city must contain at least one character and must not contain any special characters or numbers.'
            : ''
        }
      />
      <TextField
        id="postalCode"
        className="postalCode"
        label="Postal code"
        variant="outlined"
        {...register('postalCode')}
        error={!!errors.postalCode}
        helperText={errors.postalCode ? errors.postalCode.message : ''}
      />
      <TextField
        id="country"
        className="country"
        select
        label="Country"
        variant="outlined"
        onChange={(e) => {
          setCountry(e.target.value);
        }}
        error={!!errors.country}
        helperText={errors.country ? errors.country.message : ''}
      >
        {currencies.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.value}
          </MenuItem>
        ))}
      </TextField>
      <Button type="submit" variant="outlined">
        Registration
      </Button>
    </Box>
  );
}
