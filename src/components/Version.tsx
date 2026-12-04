import React from 'react';

/**
 * Version component
 * @param {Object} props 
 * @returns 
 */
const Version = (props: React.ComponentPropsWithoutRef<'span'>) => {
  return <span {...props}>{'v0.1.4'}</span>;
};

export default Version;
