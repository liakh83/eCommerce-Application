export const styles = {
  mainLayoutContainer: {
    display: 'flex',
    alignItems: 'start',
    flexDirection: { md: 'row', sm: 'column', xs: 'column' },
  },
  listBox: {
    width: { md: '240px', sm: '100%', xs: '100%' },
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
};
