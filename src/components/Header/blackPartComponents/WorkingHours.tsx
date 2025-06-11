import { Box, Typography, IconButton, Menu, MenuItem } from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useState } from 'react';
import { styles } from '@components/Header/blackPartComponents/blackPartComponents.styles';
import { MouseEvent } from 'react';

const WorkingHours = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = !!anchorEl;

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={styles.workingHoursContainer}>
      <Typography sx={styles.greyText}>Mon–Thu:</Typography>
      <Typography sx={styles.whiteText}>9:00 AM – 5:30 PM</Typography>
      <IconButton onClick={handleClick} sx={styles.white}>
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
