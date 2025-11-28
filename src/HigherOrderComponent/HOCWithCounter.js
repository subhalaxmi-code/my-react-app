import React, {useState} from 'react';
const HOCWithCounter = (WrappedComponent) => {
    return function EnhancedComponent(props){
        const[count, setCount] = useState(0);
        const increment = () => setCount(prev => prev + 1);

        return(
            <WrappedComponent
            count={count}
            increment={increment}
            {...props}
            />
        );
    };
};
export default HOCWithCounter;