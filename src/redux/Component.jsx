import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./store";

export default function Component() {

    const count = useSelector((state) => state.count.value);
    const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(increment())}>+</button><hr></hr>
      {count}<hr></hr>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}
