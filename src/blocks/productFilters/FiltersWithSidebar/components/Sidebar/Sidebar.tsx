import type { DrawerProps } from '@mui/material/Drawer';
import React, { useCallback } from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';

import {FilterSize,
  FilterBrand,
  FilterColor,
  FilterPrice,
  FilterGender} from './components';

interface SidebarProps {
  onClose: () => void;
  open: boolean;
  variant: NonNullable<DrawerProps['variant']>;
}

const Sidebar = ({ open, variant, onClose }: SidebarProps) => {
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
          position: 'relative',
          width: '100%',
          maxWidth: 320,
          minWidth: 320,
          border: 0,
        },
      }}
    >
      <Box
        paddingY={2}
        display={'flex'}
        flexDirection={'column'}
        height={1}
        padding={{ xs: 2, md: 0 }}
      >
        <Box marginBottom={3}>
          <FilterPrice />
        </Box>
        <Box marginBottom={3}>
          <FilterGender />
        </Box>
        <Box marginBottom={3}>
          <FilterSize />
        </Box>
        <Box marginBottom={3}>
          <FilterColor />
        </Box>
        <Box>
          <FilterBrand />
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
