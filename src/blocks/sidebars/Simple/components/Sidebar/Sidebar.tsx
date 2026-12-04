import type { DrawerProps } from '@mui/material/Drawer';
import React, { useCallback } from 'react';
import { useTheme } from '@mui/material/styles';
import Drawer from '@mui/material/Drawer';
import { SidebarNav } from './components';

interface SidebarProps {
  onClose: () => void;
  open: boolean;
  variant: NonNullable<DrawerProps['variant']>;
}

const Sidebar = ({ open, variant, onClose }: SidebarProps) => {
  const theme = useTheme();

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <Drawer
      anchor="left"
      onClose={handleClose}
      open={open}
      variant={variant}
      sx={{
        '& .MuiPaper-root': {
          width: '100%',
          maxWidth: 320,
          top: { xs: 0, md: 71 },
          height: { xs: '100%', md: 'calc(100% - 71px)' },
          background: theme.palette.alternate.main,
        },
      }}
    >
      <SidebarNav />
    </Drawer>
  );
};

export default Sidebar;
