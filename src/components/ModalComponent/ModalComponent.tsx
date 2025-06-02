import { Box, Dialog, DialogContent, IconButton } from '@mui/material';
import { styles } from './Modal.style';
import CloseIcon from '@mui/icons-material/Close';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  imageUrl: string;
}

const ModalComponent = ({ open, onClose, imageUrl }: ModalProps) => {
  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md">
        <IconButton onClick={onClose} sx={styles.buttonClose} aria-label="close">
          <CloseIcon />
        </IconButton>
        <DialogContent sx={styles.content}>
          {imageUrl && <Box component="img" src={imageUrl} alt="Paella dish" />}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ModalComponent;
