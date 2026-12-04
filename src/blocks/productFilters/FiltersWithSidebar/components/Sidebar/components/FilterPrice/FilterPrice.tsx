import React, { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';

import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const valuetext = (value: number) => `$${value}`;

const FilterPrice = () => {
  const [value, setValue] = useState([20, 400]);
  const [open, setOpen] = useState(true);

  const handleClick = useCallback(() => {
    setOpen((prevOpen) => !prevOpen);
  }, []);

  const handleChange = useCallback((_event: Event, newValue: number | number[]) => {
    if (Array.isArray(newValue)) {
      setValue(newValue);
    }
  }, []);

  return (
    <Box>
      <Box
        display={'flex'}
        justifyContent={'space-between'}
        marginBottom={1}
        sx={{ cursor: 'pointer' }}
        onClick={handleClick}
      >
        <Typography fontWeight={700}>
          Price:{' '}
          <Typography component={'span'} fontWeight={700}>
            {value.map(valuetext).join(' - ')}
          </Typography>
        </Typography>
        {open ? <ExpandLess /> : <ExpandMore />}
      </Box>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box paddingX={3}>
          <Slider
            value={value}
            onChange={handleChange}
            valueLabelDisplay="off"
            getAriaValueText={valuetext}
            min={20}
            max={1230}
            disableSwap={true}
          />
        </Box>
      </Collapse>
    </Box>
  );
};

export default FilterPrice;
