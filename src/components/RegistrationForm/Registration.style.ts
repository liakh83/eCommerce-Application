export const styles = {
  formContainer: {
    m: '40px auto',
  },
  header: {
    m: 'auto',
    marginBottom: 5,
    p: 1,
  },
  basicContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    p: 1,
    gap: 5,
    width: '100%',
    m: 'auto',
    marginBottom: 1,
    flexWrap: 'wrap',
  },
  basicContainerPersonalInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    p: 1,
    gap: 5,
    maxWidth: '1200px',
    m: 'auto',
    marginBottom: 1,
    flexWrap: 'wrap',
    '@media (max-width: 600px)': {
      flexDirection: 'column',
    },
  },
  emailAndPasswordTextField: {
    flex: '1 1 300px',
  },
  personalInfoTextFields: {
    flex: '1 1 30%',
    maxWidth: '47%',
    '@media (max-width: 600px)': {
      maxWidth: '100%',
    },
  },
  shippingAddressTextFields: {
    width: '200px',
    flex: '1 1',
    '@media (max-width: 900px)': {
      flex: '1 1 280px',
    },
  },
  checkboxContainer: {
    display: 'flex',
    flexDirection: 'column',
    m: 'auto',
    p: 1,
  },
  buttonContainer: {
    m: 'auto',
    marginBottom: 3,
    p: 1,
  },
  typographyContainer: {
    display: 'flex',
    justifyContent: 'center',
    p: 1,
    gap: 10,
    m: 'auto',
    marginBottom: 1,
    borderBottom: 1,
  },
  titleRegular: {
    p: 1,
  },
  linkSignIn: {
    textDecoration: 'none',
    p: 1,
  },
  buttonSignUp: {
    width: '50%',
    height: '60px',
  },
  snackbar: {
    backgroundColor: 'brown',
  },
};
