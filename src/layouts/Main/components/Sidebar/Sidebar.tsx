import type pagesConfig from 'layouts/navigation';
import type { DrawerProps } from '@mui/material/Drawer';
import React, { useCallback } from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import { SidebarNav } from './components';

interface SidebarProps {
  onClose: () => void;
  open: boolean;
  variant: NonNullable<DrawerProps['variant']>;
  pages: typeof pagesConfig;
}

const Sidebar = ({ pages, open, variant, onClose }: SidebarProps) => {
  const handleClose = useCallback(() => onClose(), [onClose]);
  
  return (
    <Drawer
      anchor="left"
      onClose={handleClose}
      open={open}
      variant={variant}
      sx={{
        '& .MuiPaper-root': {
          width: '100%',
          maxWidth: 280,
        },
      }}
    >
      <Box
        sx={{
          height: '100%',
          padding: 1,
        }}
      >
        <SidebarNav pages={pages} />
      </Box>
    </Drawer>
  );
};

export default Sidebar;
