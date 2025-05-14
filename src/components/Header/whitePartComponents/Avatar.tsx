import { Avatar } from '@mui/material';
import { styles } from '../Header.styles.ts';
const isOurUser = false;
const Avatars = () => {
  if (isOurUser) {
    return <Avatar alt="User" src="../../../public/avatar-authoriz.png" sx={styles.imgAvatar} />;
  }
  return <Avatar alt="User" src="../../../public/avatar-no-authorizated.png" sx={styles.imgAvatar} />;
};
export default Avatars;
