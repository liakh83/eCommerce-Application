import { Avatar } from '@mui/material';
import { styles } from '@components/Header/Header.styles';
const isOurUser = false;
const Avatars = () => {
  if (isOurUser) {
    return <Avatar alt="User" src="/avatar-authoriz.png" sx={styles.imgAvatar} />;
  }
  return <Avatar alt="User" src="/avatar-no-authorizated.png" sx={styles.imgAvatar} />;
};
export default Avatars;
