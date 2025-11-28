import React, {useState, useCallback} from 'react';

function UseCallbackExample (){
    const[count, setCount] = useState(0);

    const handleClick = useCallback(() => {
       setCount(prev => prev + 1);
    }, []);

    return(
        <div>
            <h3>UseCallbackExample</h3>
            <p>Count : {count}</p>
            <button onClick={handleClick}>Increment</button>
        </div>
    );
}

export default UseCallbackExample;