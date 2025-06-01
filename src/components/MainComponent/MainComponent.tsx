import { useGetBasicTokenApiQuery } from '@/api/getBasicTokenApi';
import { setBasicToken } from '@/redux/tokenSlice';
import { Box, Typography } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const MainComponent = () => {
  const dispatch = useDispatch();
  const { data: token } = useGetBasicTokenApiQuery(null);

  useEffect(() => {
    if (token?.access_token) {
      dispatch(setBasicToken({ token: token.access_token }));
    }
  }, [token, dispatch]);

  return (
    <Box>
      <Typography>Main</Typography>
    </Box>
  );
};

export default MainComponent;
