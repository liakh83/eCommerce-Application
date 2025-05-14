import { Box, Skeleton } from '@mui/material';
import { styles } from '@UI/Skeletons/Skeletons.styles';

const LoginSkeleton = () => {
  return (
    <Box sx={styles.skeletonContainer}>
      <Skeleton variant="text" sx={styles.skeletonTitle}></Skeleton>
      <Skeleton variant="text" sx={styles.skeletonText}></Skeleton>
      <Skeleton variant="rectangular" sx={styles.skeletonItem}></Skeleton>
      <Skeleton variant="rectangular" sx={styles.skeletonItem}></Skeleton>
      <Skeleton variant="rectangular" sx={styles.skeletonBtn}></Skeleton>
      <Skeleton variant="text" sx={styles.skeletonText}></Skeleton>
      <Skeleton variant="text" sx={styles.skeletonLink}></Skeleton>
    </Box>
  );
};

export default LoginSkeleton;
