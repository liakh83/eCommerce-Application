import { Box, Typography, IconButton, Menu, MenuItem } from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import React from 'react';
import { styles } from '@/components/Header/blackPartComponents/blackPartComponents.styles';

const WorkingHours = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={styles.workingHoursContainer}>
      <Typography sx={styles.greyText}>Mon–Thu:</Typography>
      <Typography sx={styles.whiteText}>9:00 AM – 5:30 PM</Typography>
      <IconButton onClick={handleClick} sx={{ color: 'white' }}>
        <ArrowDropDownIcon />
      </IconButton>

      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={handleClose}>Fri: 9:00 AM – 3:00 PM</MenuItem>
        <MenuItem onClick={handleClose}>Sat–Sun: Closed</MenuItem>
      </Menu>
    </Box>
  );
};
export default WorkingHours;
