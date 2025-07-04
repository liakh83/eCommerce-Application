import {
  Avatar,
  Card,
  CardContent,
  Collapse,
  Link,
  List,
  ListItemText,
  ListSubheader,
  Typography,
} from '@mui/material';
import { styles } from './TeamMember.style';
import GitHubIcon from '@mui/icons-material/GitHub';
import { useState } from 'react';

interface Props {
  name: string;
  role: string;
  roleDescription: string;
  avatarSrc: string;
  description: string;
  githubUrl: string;
  githubUsername: string;
  pages: string[];
}

const TeamMemberCard = ({
  name,
  role,
  roleDescription,
  avatarSrc,
  description,
  githubUrl,
  githubUsername,
  pages,
}: Props) => {
  const [showRoleInfo, setShowRoleInfo] = useState(false);

  const handledToggleRole = () => {
    setShowRoleInfo((prev) => !prev);
  };

  return (
    <Card sx={styles.cardContainer} component="article">
      <Avatar sx={styles.avatar} src={avatarSrc} alt={name} />
      <CardContent component="section">
        <Typography variant="h6" component="h2" sx={styles.name}>
          {name}
        </Typography>
        <Typography variant="subtitle1" component="h3" onClick={handledToggleRole} sx={styles.role}>
          {role}
        </Typography>
        <Collapse in={showRoleInfo}>
          <Typography variant="body2" component="p" sx={styles.roleInfo}>
            {roleDescription}
          </Typography>
        </Collapse>
        <Typography>{description}</Typography>
        <List
          component="ul"
          aria-labelledby={`contribution-${githubUsername}`}
          subheader={
            <ListSubheader sx={styles.subTitle} component="h4" id={`contribution-${githubUsername}`}>

              Contribution:
            </ListSubheader>
          }
        >
          {pages.map((page, index) => (
            <li key={index}>
              <ListItemText primary={page} />
            </li>
          ))}
        </List>
        <Link href={githubUrl} target="_blank" rel="noopener noreferrer" sx={styles.linkGit}>
          <GitHubIcon />
          {githubUsername}
        </Link>
      </CardContent>
    </Card>
  );
};

export default TeamMemberCard;
