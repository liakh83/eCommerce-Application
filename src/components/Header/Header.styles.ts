export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  blackPart: {
    height: '44px',
    width: '100%',
    background: '#020202',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    color: '#fff',
  },

  blackPartContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  whitePart: {
    height: '92px',
    background: '#fff',
    maxWidth: '1440px',
    width: '100%',
    display: 'flex',
    padding: '0 8px 0',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  imgAvatar: {
    width: 36,
    height: 36,
    backgroundColor: '#add8e6',
  },

  imgLogo: {
    width: 33,
    height: 32,
    display: { md: 'block', sm: 'block', xs: 'none' },
  },

  imgLogoLink: {
    display: { md: 'block', sm: 'block', xs: 'none' },
  },

  navButtons: {
    backgroundColor: '#fff',
    color: '#000',
    fontWeight: 600,
    fontSize: '14px',
    textAlign: { md: 'center', sm: 'start', xs: 'start' },
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: '#D3D3D3',
    },
  },

  activeButton: {
    backgroundColor: '#DCDCDC',
    textDecoration: 'underline',
    pointerEvents: 'none',
  },

  usersButtons: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  burgerMenu: {
    display: { md: 'none', sm: 'none', xs: 'block' },
  },

  boxMenu: {
    width: '80%',
    maxWidth: 300,
    padding: 2,
  },

  navList: {
    display: 'flex',
    flexDirection: 'column',
    alginItems: 'center',
    justifyContent: 'center',
  },

  bigAvatarBox: {
    display: 'flex',
    alginItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },

  slideMenu: {
    borderBottom: '1px solid #ccc',
    textAlign: 'left',
  },

  textButtonSlideMenu: {
    fontSize: '1.1rem',
    fontWeight: 500,
  },

  rowMenu: {
    display: { md: 'block', sm: 'block', xs: 'none' },
  },

  bigAvatar: {
    width: '100px',
    height: '100px',
    backgroundColor: '#D3D3D3',
  },
};
