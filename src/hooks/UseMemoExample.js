import React, {useState, useMemo} from 'react';
function UseMemoExample(){
  const[count, setCount] = useState(0);
  const ExpensiveCalculation = useMemo(() =>{
    console.log('calcuating....');
    return count * 2;
  },[count]);
  return(
    <div>
        <h3>usememo example</h3>
        <p>Count: {count}</p>
        <p>Double: {ExpensiveCalculation}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
export default UseMemoExample;