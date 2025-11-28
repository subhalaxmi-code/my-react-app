import React from 'react';

const HOCClickCounter = ({count, increment}) => {
    return(
        <div>
            <button onClick={increment}>Clicked {count} times</button>
        </div>
    );
};
export default HOCClickCounter;