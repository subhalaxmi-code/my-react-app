import React, {useRef} from 'react';
function UseRefExample() {
    const inputRef = useRef();
    const focusinput = () => {
        inputRef.current.focus();
    };

    return(
        <div>
            <h3>UseRef example</h3>
            <input ref={inputRef} placeholder="click button to focus" />
            <button onClick = {focusinput}>Focus input</button>
        </div>
    );
}
export default UseRefExample;