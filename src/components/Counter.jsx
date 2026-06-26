import { useDispatch, useSelector } from "react-redux";
import { increment,decrement,reset } from "../features/counter/counterSlice";

function Counter() {
  const dispatch = useDispatch();

  const count = useSelector(
    (state) => state.counter.count
  );

  return (
    <div>
      <h2>Counter: {count}</h2>

      <button onClick={() => dispatch(increment())}>
        +
      </button>

      <button onClick={() => dispatch(decrement())}>
        -
      </button>

      <button onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}

export default Counter;