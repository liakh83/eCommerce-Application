export const styles = {
  cardContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: { xs: 'column', sm: 'row' },
    p: 1,
    boxShadow: 3,
  },

  avatar: {
    width: '200px',
    height: '200px',
  },

  name: {
    fontWeight: '600',
    fontSize: '1.2rem',
    margin: '5px 0 5px',
  },

  role: {
    cursor: 'pointer',
    transition: 'opacity 0.3s',
    color: 'primary.main',
    margin: '5px 0 5px',
    '&: hover': {
      opacity: 0.6,
      textDecoration: 'underline',
    },
  },

  roleInfo: {
    margin: '5px 0 10px',
  },

  subTitle: {
    color: 'text.primary',
    fontWeight: 600,
    fontSize: '1rem',
    lineHeight: 0.5,
    backgroundColor: 'transparent',
    pl: 0,
  },

  linkGit: {
    display: 'flex',
    alignItem: 'center',
    gap: 0.5,
    textDecoration: 'none',
    transition: 'opacity 0.3s',
    '&: hover': {
      opacity: 0.6,
      textDecoration: 'underline',
    },
  },
};
