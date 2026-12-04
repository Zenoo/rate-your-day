import { SITE_BASE_PATH } from '../sitePath.mts';
import type { BoxProps } from '@mui/material/Box';
import React from 'react';
import { Box } from '@mui/material';

interface ImageProps extends Omit<BoxProps<'img'>, 'src' | 'alt'> {
  src: string;
  alt: string;
}

/**
 * Image component
 * @param {Object} props
 * @param {String} props.src Image source (without /static/images/)
 * @param {String} props.alt Image alt
 * @param {React.MouseEventHandler} [props.onClick] Image onClick handler
 * @returns
 */
const Image = ({
  src,
  alt,
  ...rest
}: ImageProps) => {
  const extension = src.match(/\.(?<extension>[^/.]+)$/)?.groups?.extension;
  return (
    <picture>
      {extension && extension !== 'svg' && (
        <source
          srcSet={`${SITE_BASE_PATH}images/webp/${src.replace(/\.[^/.]+$/, '')}.webp`}
          type="image/webp"
        />
      )}
      <source
        srcSet={`${SITE_BASE_PATH}images/${src}`}
        type={extension && `image/${extension === 'jpg' ? 'jpeg' : extension}`}
      />
      <Box alt={alt} component="img" src={`${SITE_BASE_PATH}images/${src}`} {...rest} />
    </picture>
  );
};

export default Image;
