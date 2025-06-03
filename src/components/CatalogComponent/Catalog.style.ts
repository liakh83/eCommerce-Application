export const styles = {
  catalogPage: {
    display: 'flex',
    alignItems: 'start',
    gap: 1,
    maxWidth: 1440,
    width: '100%',
    padding: 1,
    margin: 1,
    '@media (max-width: 600px)': {
      flexDirection: 'column',
    },
  },

  layout: {
    display: 'flex',
    width: '100%',
  },

  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    width: '30%',
    backgroundColor: 'var(--color-light)',
    borderRadius: 1,
    p: 1,
    '@media (max-width: 600px)': {
      width: '100%',
    },
  },

  content: {
    display: 'flex',
    flexDirection: 'column',
    width: '70%',
    backgroundColor: 'var(--color-light)',
    borderRadius: 1,
    p: 1,
    '@media (max-width: 600px)': {
      width: '100%',
    },
  },

  navButton: {
    display: 'flex',
    flexDirection: 'row',
    p: 1,
    gap: 1,
    maxWight: '100px',
  },

  controllers: {
    display: 'flex',
    flexDirection: 'row',
    p: 1,
    m: 1,
    gap: 1,
  },

  sortCards: {
    wight: '100px',
  },

  inputPrice: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
  },
  productsContainer: {
    // m:'auto'
    //  wight: '100%'
  },
  Slider: {
    width: '90%',
    alignSelf: 'center',
  },
  listContainer: {
    '@media (max-width: 600px)': {
      display: 'flex',
    },
  },
  listButton: {
    '@media (max-width: 600px)': {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
  },
  listIcon: {
    '@media (max-width: 600px)': {
      marginLeft: '30px',
    },
  },
  header: {
    '@media (max-width: 600px)': {
      m: 'auto',
    },
  },
  inputContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    '@media (max-width: 600px)': {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
    },
  },
  breadСrumbs: {
    display: 'flex',
  },
  listItem: {
    width: '100px',
  },

  breadСrumbsElems: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center ',
  },
};
