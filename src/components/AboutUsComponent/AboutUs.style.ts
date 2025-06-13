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
};
