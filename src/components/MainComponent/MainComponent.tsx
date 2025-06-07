import { useGetBasicTokenApiQuery } from '@api/getBasicTokenApi';
import { setBasicToken } from '@redux/tokenSlice';
import { Typography } from '@mui/material';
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
    <>
      <Typography>Main</Typography>
    </>
  );
};

export default MainComponent;
