export const styles = {
  mainContainer: {
    display: 'flex',
    flexDirection: 'column',
    alightItems: 'center',
    maxHeight: '100vh',
    gap: 2,
    maxWidth: 400,
    padding: 1,
    margin: 1,
  },

  titleSemiBold: {
    letterSpacing: '0.06em',
    fontSize: '18px',
    fontWeight: 600,
  },
  discountBlock: {
    width: '95%',
    height: '400px',
    background: 'url(/discount.webp) no-repeat',
    backgroundSize: 'cover',
    borderRadius: '50px',
    '@media (max-width:580px)': {
      display: 'flex',
      flexDirection: 'column',
      alightItems: 'center',
    },
  },
  discountBlockText: {
    height: '300px',
    width: '40%',
    borderRadius: '50px',
    backgroundColor: 'white',
    marginLeft: 'auto',
    opacity: '0.65',
    '@media (max-width:580px)': {
      width: '100%',
    },
  },
  discountCode: {
    marginLeft: '50px',
    marginTop: '-10px',
    color: 'white',
    fontSize: '40px',
    '@media (max-width:580px)': {
      fontSize: '30px',
      textAlign: 'center',
      marginLeft: '0px',
    },
  },
  text: {
    display: 'flex',
    alightItems: 'center',
    justifyContent: 'center',
    '@media (max-width:830px)': {
      fontSize: '50px',
    },
  },
  signature: {
    display: 'flex',
    alightItems: 'center',
    justifyContent: 'center',
    marginTop: '30px',
    fontSize: '20px',
    '@media (max-width:830px)': {
      fontSize: '22px',
      textAlign: 'center',
    },
    '@media (max-width:580px)': {
      fontSize: '23px',
      textAlign: 'center',
    },
  },
  copyIcon: {
    marginLeft: '25px',
    color: 'white',
    cursor: 'pointer',
    '@media (max-width:580px)': {
      fontSize: '30px',
      textAlign: 'center',
      marginLeft: '0px',
    },
  },
  promoCode: {
    display: 'flex',
    '@media (max-width:580px)': {
      m: 'auto',
    },
  },
};
