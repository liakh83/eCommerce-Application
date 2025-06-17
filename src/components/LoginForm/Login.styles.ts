export const styles = {
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    maxWidth: 400,
    padding: 1,
    margin: 1,
    borderRadius: 1,
    backgroundColor: 'var(--color-light)',
    border: 0.2,
    borderColor: 'var(--color-dark)',
  },

  titleSemiBold: {
    letterSpacing: '0.06em',
    fontSize: '18px',
    fontWeight: 600,
  },

  titleLight: {
    fontSize: '14px',
    fontWeight: 300,
    letterSpacing: '0.06em',
  },

  titleRegular: {
    fontSize: '14px',
    fontWeight: 400,
    letterSpacing: '0.06em',
  },

  inputSignIn: {
    '& .MuiInputBase-root': {
      backgroundColor: 'var(--color-base)',
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderWidth: 2,
      },
      '@media (hover: hover)': {
        '&:hover fieldset': {
          borderColor: 'var(--mui-primary)',
        },
      },
    },
  },

  linkSignUp: {
    letterSpacing: '0.06em',
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    display: 'contents',
    '@media (hover: hover)': {
      '&:hover': {
        textDecoration: 'underline',
      },
    },
  },
};
