import type pagesConfig from 'demos/ecommerce/layouts/navigation';
import React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { NavItem } from './components';

interface MobileMenuProps {
  pages: typeof pagesConfig;
}

const MobileMenu = ({ pages = [] }: MobileMenuProps) => {
  return (
    <Box>
      {pages.map((p, i) => (
        <Box key={i} marginY={2}>
          {!p.children ? (
            <Link
              href={p.href}
              color={'text.primary'}
              underline={'none'}
              sx={{
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              {p.title}
            </Link>
          ) : (
            <NavItem title={p.title} items={p.children} />
          )}
        </Box>
      ))}
    </Box>
  );
};

export default MobileMenu;
