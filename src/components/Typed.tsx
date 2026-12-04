import { useEffect, useRef } from 'react';
import TypedLib, { type TypedOptions } from 'typed.js';

const Typed = (options: TypedOptions) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (! ref.current) {
      return;
    }
    const typed = new TypedLib(ref.current, options);

    return () => {
      if (!typed) {
        return;
      }
      typed.destroy();
    };
  }, [ref, options]);

  return (
    <div>
      <span ref={ref} />
    </div>
  );
};

export default Typed;