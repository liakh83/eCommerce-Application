export const styles = {
  basicContainer: {
    width: '300px',
    height: '420px',
    border: ' 1px solid',
    transition: 'all 0.5s',
    cursor: 'pointer',
    ':hover': {
      transform: 'scale(1.03)',
      borderColor: 'red',
    },
  },

  imgContainer: {
    height: '220px',
    width: '250px',
    backgroundSize: 'contain',
    m: 'auto',
  },

  products: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'stretch ',
    gap: '10px',
    flexDirection: 'row',
    textAlgin: 'center',
    m: '20px',
  },

  button: {
    backgroundColor: 'red',
  },

  price: {
    marginTop: '10px',
    marginLeft: '20px',
    fontSize: '15px',
    textDecoration: 'line-through',
  },

  productName: {
    height: '50px',
    marginBottom: '30px',
  },

  discountedPrice: {
    display: 'flex',
  },

  discountedLabel: {
    display: 'flex',
    width: '80px',
    height: '50px',
    backgroundColor: 'yellow',
    position: 'absolute',
    marginTop: '-300px',
    marginLeft: '-16px',
    borderRadius: '0px 20px 20px',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '25px',
  },

  notProducts: {
    width: '100%',
    height: '500px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center ',
    fontSize: '30px',
  },
};
