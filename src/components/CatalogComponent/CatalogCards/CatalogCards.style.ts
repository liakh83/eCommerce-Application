export const styles = {
  basicContainer: {
    width: '300px',
    height: '420px',
    border: ' 1px solid',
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
    justifyContent: 'space-between',
    alignItems: 'stretch ',
    gap: '10px',
    flexDirection: 'row',
    textAlgin: 'center',
    m: '20px',
    '@media (max-width: 1451px)': {
      justifyContent: 'center',
    },
  },
  button: {
    backgroundColor: 'red',
  },
  cardButton: {},
  price: {
    marginTop: '10px',
  },
};
