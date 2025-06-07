export const style = (isDisabled: boolean) => ({
  ...styles.personalInfoTextFields,
  '& .MuiOutlinedInput-notchedOutline': {
    border: isDisabled ? 'none' : undefined,
  },
  '& .Mui-disabled .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '& .MuiOutlinedInput-root': {
    backgroundColor: isDisabled ? 'transparent' : 'white',
  },
  pointerEvents: isDisabled ? 'none' : 'auto',
});

export const checkboxContainer = (isDisabled: boolean) => ({
  display: isDisabled ? 'none' : 'flex',
  flexDirection: 'column',
  m: 'auto',
  p: 1,
});

export const styles = {
  mainLayoutContainer: {
    display: 'flex',
    alignItems: 'start',
    flexDirection: { md: 'row', sm: 'column', xs: 'column' },
    width: '100%',
  },

  listBox: {
    width: { md: '240px', sm: '92%', xs: '92%' },
    border: '1px solid black',
    borderRadius: '10px',
    m: 3,
  },

  renderBox: { flexGrow: 1, p: 3 },
  avatarBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    mb: 2,
    width: { md: '65vw', sm: '100%', xs: '100%' },
  },

  navButtons: {
    backgroundColor: '#fff',
    color: '#000',
    fontWeight: 600,
    fontSize: '14px',
    textAlign: { md: 'center', sm: 'start', xs: 'start' },
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: '#D3D3D3',
    },
  },

  boxInformProfile: {
    width: '100%',
  },

  inputsInformProfile: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2',
    minWidth: '60vw',
  },

  personalInfoTextFields: {
    width: '100%',
    marginBottom: '10px',
  },

  shippingAddressTextFields: {
    width: '100%',
    flex: '1 1',
    '@media (max-width: 900px)': {
      flex: '1 1 280px',
    },
  },

  buttonBox: {
    width: '50%',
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

  typographyContainer: {
    display: 'flex',
    justifyContent: 'start',
    p: 1,
    gap: 10,
    marginBottom: 1,
    borderBottom: 1,
  },

  emailAndPasswordTextField: {
    flex: '1 1 300px',
    margin: '40px',
  },

  width100: {
    width: '100%',
  },
};
