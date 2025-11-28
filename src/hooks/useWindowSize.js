 import { useState, useEffect } from 'react';

 const useWindowSize = () => {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
};

export default useWindowSize;

// To call it in app or other file

// import useWindowSize from './useWindowSize'; // adjust path as needed

// const WindowSizeDisplay = () => {
//   const { width, height } = useWindowSize();

//   return (
//     <div>
//       <h2>Window Dimensions</h2>
//       <p>Width: {width}px</p>
//       <p>Height: {height}px</p>
//     </div>
//   );
// };

// export default WindowSizeDisplay;

