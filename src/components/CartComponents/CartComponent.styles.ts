export const styles = {
  emptyCartContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '10px',
  },
  emptyCartImg: {
    maxWidth: '250px',
    width: '100%',
    margin: '0 auto 20px',
  },
  filledCart: {
    display: 'flex',
    flexDirection: { md: 'row', sm: 'column', xs: 'column' },
    alignItems: 'start',
    justifyContent: 'center',
    margin: '0 10px 10px 10px',
    width: '100%',
  },
};
