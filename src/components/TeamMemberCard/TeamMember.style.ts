export const styles = {
  cardContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: 1,
  },

  cardContent: {
    gap: 1,
  },

  avatar: {
    width: '200px',
    height: '200px',
  },

  name: {
    fontWeight: '600',
  },

  role: {
    cursor: 'pointer',
    transition: 'opacity 0.3s',
    color: 'primary.main',
    '&: hover': {
      opacity: 0.6,
    },
  },

  linkGit: {
    display: 'flex',
    alignItem: 'center',
    gap: 0.5,
    textDecoration: 'none',
    transition: 'opacity 0.3s',
    '&: hover': {
      opacity: 0.6,
    },
  },
};
