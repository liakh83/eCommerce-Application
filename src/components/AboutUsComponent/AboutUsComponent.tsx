import { Box, Link, Typography } from '@mui/material';
import { styles } from './AboutUs.style';
import TeamMemberCard from '@TeamMemberCard/TeamMemberCard';
import { members } from './TeamMembersData';

const AboutUsComponent = () => {
  return (
    <Box sx={styles.container}>

      <Typography variant="h3" component="h1" sx={styles.headTitle}>
        Last Breath team
      </Typography>
      <Typography variant="body1" component="p">
        Welcome to our project! This website is built as a modern frontend application using React, TypeScript, and
        Vite. It leverages powerful tools like MUI for responsive UI components, Redux Toolkit and RTK Query for state
        and API management, as well as React Hook Form and Zod for form handling and validation.
      </Typography>

      <Typography variant="h6" component="h2" sx={styles.title}>
        Project goals and teamwork
      </Typography>
      <Typography variant="body1" component="p">
        The main goal of this project was to develop and strengthen frontend development skills while learning how to
        effectively collaborate within a team. The most important aspect was to communicate clearly, coordinate tasks,
        and solve challenges together — because building a successful product relies not only on technical skills but
        also on teamwork and mutual understanding. We successfully achieved this by maintaining open communication and
        supporting each other throughout the development process.
      </Typography>
      <Typography variant="h6" component="h2" sx={styles.title}>
        What we’ve learned
      </Typography>
      <Typography variant="body1" component="p">
        We learned a great deal throughout the development process. Not only did we enhance our technical skills, but we
        also significantly improved our communication and teamwork abilities. A huge thank you to RS School for this
        incredible opportunity, and special thanks to our mentor for their guidance and support.
      </Typography>
      <Box sx={styles.cardsWrapper}>
        {members.map((member) => (
          <TeamMemberCard key={member.githubUsername} {...member} />
        ))}
      </Box>
      <Link sx={styles.logoContainer} href="https://rs.school/" target="_blank" rel="noopener noreferrer">
        <Box component="img" src="rsschool-logo.svg" alt="rsschool-logo" sx={styles.linkLogo} />
      </Link>
    </Box>
  );
};

export default AboutUsComponent;
