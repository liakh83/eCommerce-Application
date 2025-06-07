export const styles = {
  container: {
    width: '100%',
    height: '200px',
    background: '#020202',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'end',
  },

  footerBottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    color: '#fff',
  },

  white: {
    color: '#fff',
  },

  yearFooter: {
    color: '#aaa',
    fontSize: '0.875rem',
  },

  itemContainer: {
    maxWidth: '1400px',
    width: '100%',
    color: '#fff',
    display: 'flex',
    flexDirection: { sm: 'column', md: 'row', xs: 'column' },
    justifyContent: 'space-between',
    gap: 2,
    padding: '20px',
    boxSizing: 'border-box',
  },

  textBlock: {
    maxWidth: { xs: '100%', sm: '60%' },
  },

  itemFirstString: {
    fontFamily: 'Medium',
    fontWeight: 500,
    fontSize: { xs: '22px', sm: '32px', md: '38px' },
    lineHeight: '133%',
    color: '#fff',
  },

  itemSecondString: {
    fontFamily: 'Light',
    fontWeight: 300,
    fontSize: { xs: '14px', sm: '16px' },
    lineHeight: '133%',
    color: '#fff',
  },

  stack: {
    display: 'flex',
    alignItems: { md: 'center' },
    justifyContent: { sm: 'center' },
    width: { xs: '100%', sm: 'auto' },
    flexDirection: 'row',
  },

  input: {
    backgroundColor: 'transparent',
    color: '#fff',
    borderRadius: '4px',
    height: '50px',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#fff',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#fff',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#fff',
    },
    input: {
      color: '#fff',
    },
    width: { xs: '100%', sm: '391px' },
  },

  inputButton: {
    backgroundColor: '#1976d2',
    textTransform: 'none',
    height: '50px',
    fontFamily: 'SemiBold',
    fontWeight: 600,
    fontSize: '14px',
    px: 4,
    borderRadius: '4px',
    width: { xs: '50%', sm: '151px' },
    '&:hover': {
      backgroundColor: '#1565c0',
    },
  },
};
