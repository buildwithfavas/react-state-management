import useStore from "./store";

export default function Component2() {
  const { count, increment, decrement } = useStore();
  return (
    <div>
      <button onClick={increment}>+</button>
      <hr></hr>
      {count}
      <hr></hr>
      <button onClick={decrement}>-</button>
    </div>
  );
}
