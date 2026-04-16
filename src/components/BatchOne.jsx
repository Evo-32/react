import  {useReducer } from 'react';

function BatchOne() {
  
    function reducer(state,action){
        switch(action.type){
            case 'increment':
                return state+1;
                case 'decrement':
                    return state>0? state-1 : 0    ;
                                    default:
                        return state;
        }  
    }


//   const [count, setCount] = useState(0);
  const [count,dispatch] = useReducer(reducer, 0) //the reducer updates the state while the dispatch sends action
  

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({type:'increment'})}>Increment</button>
      <button onClick={() => dispatch({type:'decrement'})}>Decrement</button>
    </div>
  );
}

export default BatchOne;
