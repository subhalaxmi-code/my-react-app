import {useSelector, useDispatch} from 'react-redux';
import {increment, decrement, reset, start, stop} from './counterSlice';

function Counter() {
     const value = useSelector((state) => state.counter.value);
     const isRunning = useSelector((state) => state.counter.isRunning);
     const dispatch = useDispatch();


    return(
        <div>
            <h2>Count: {value}</h2>
            <button onClick={() => dispatch(increment())} disabled={!isRunning}>Increment</button>
            <button onClick={() => dispatch(decrement())} disabled={!isRunning}>Decrement</button>
            <button onClick={() => dispatch(reset())}>Reset</button>
            <button onClick={() => dispatch(start())}>Start</button>
            <button onClick={() => dispatch(stop())}>Stop</button>
        </div>
    );
}
export default Counter;