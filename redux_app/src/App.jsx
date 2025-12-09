import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./features/counter/counterSlice";

function App() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Counter: {value}</h1>

      <button onClick={() => dispatch(increment())}>+ Increase</button>
      <button onClick={() => dispatch(decrement())}>- Decrease</button>
    </>
  );
}

export default App;
