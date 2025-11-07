import { useEffect } from "react";
import counterStore from "./store";

export default function Btn() {
  const incrementCount = counterStore((store) => store.incrementCount);
  const decrementCount = counterStore((store) => store.decrementCount);
  const resetCount = counterStore((store) => store.resetCount);
  const incrementByFive = counterStore((store) => store.incrementByFive);
  const decrementByFive = counterStore((store) => store.decrementByFive);

  const users = counterStore((store) => store.users);
  const getUsers = counterStore((store) => store.getUsers);


  useEffect(() => {
    getUsers();
  },[getUsers]);
  return (
    <div>
      <button
        onClick={() => {
          incrementCount();
        }}
      >
        +1
      </button>
      <button
        onClick={() => {
          decrementCount();
        }}
      >
        -1
      </button>
      <button onClick={() => {
        resetCount()
      }}>
        reset
      </button>
      <button onClick={() => {
        incrementByFive()
      }}>+5</button>
      <button onClick={() => {
        decrementByFive()
      }}>-5</button>
      {
        users.map((item) => {
            return <h2 key={item.id}>{item.name}</h2>
        })
      }
    </div>
  );
}
