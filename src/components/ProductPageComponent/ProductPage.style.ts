export const styles = {
  productContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '1440px',
    width: '100%',
    margin: '0 auto',
    p: 2,
    gap: 1,
    '@media (max-width: 500px)': {
      pl: 1,
      pr: 1,
    },
  },

  swiperWrapper: {
    position: 'relative',
    display: 'flex',
    width: '100%',
    maxWidth: '400px',
    maxHeight: '400px',
  },

  imgContainer: {
    display: 'block',
    width: '100%',
    height: 'auto',
    objectFit: 'contain',
    cursor: 'zoom-in',
  },

  buttonAdd: {
    mt: 2,
    maxWidth: '150px',
  },

  buttonRemove: {
    mt: 2,
    maxWidth: '150px',
    backgroundColor: 'orange',
  },

  arrowLeft: {
    position: 'absolute',
    top: '50%',
    zIndex: 10,
    color: 'var(--mui-primary)',
    left: '-60px',
    transform: 'translateY(-50%)',
    transition: 'left 0.3s ease',
    '@media (max-width: 500px)': {
      left: '0px',
    },
  },

  chevronSize: {
    fontSize: '44px',
  },

  arrowRight: {
    position: 'absolute',
    top: '50%',
    zIndex: 10,
    color: 'var(--mui-primary)',
    right: '-60px',
    transform: 'translateY(-50%)',
    transition: 'right 0.3s ease',
    '@media (max-width: 500px)': {
      right: '0px',
    },
  },

  price: {
    marginTop: '10px',
    marginLeft: '20px',
    fontSize: '15px',
    textDecoration: 'line-through',
  },

  discountedPrice: {
    display: 'flex',
  },

  discount: {
    color: 'var(--mui-primary)',
  },

  content: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: 'auto',
  },

  buttonClose: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    zIndex: 10,
    color: 'var(--mui-primary)',
  },
};
