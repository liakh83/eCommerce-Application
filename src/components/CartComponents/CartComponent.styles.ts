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
  cardList: {
    width: { md: '80%', sm: '100%', xs: '100%' },
    marginRight: '30px',
  },
  informBox: {
    display: 'flex',
    alignItems: 'center',
  },
  imgCart: {
    width: '80px',
  },
  totalItem: {
    marginTop: '10px',
    width: { md: '20%', sm: '100%', xs: '100%' },
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'rgb(245, 245, 245)',
    borderRadius: '4px',
  },
  applyButton: {
    marginTop: '8px',
    marginBottom: '16px',
  },
  totalTextItem: {
    display: 'flex',
    justifyContent: 'space-between',
    my: '16px',
  },
  boldText: { fontWeight: 'bold' },
};
