export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    p: 1,
    width: '1200px',
    m: '0 auto',
  },

  cardsWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },

  linkLogo: {
    maxWidth: '150px',
    height: '50px',

    transition: 'opacity 0.3s',
    '&: hover': {
      opacity: 0.6,
    },
  },

  logoContainer: {
    margin: '0 auto',
  },

  headTitle: {
    mt: 1,
    fontSize: '2rem',
    m: '0 auto',
  },

  title: {
    mt: 1,
    ml: 1,
    fontWeight: 400,
  },
};
