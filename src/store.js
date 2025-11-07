import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";
import { devtools } from "zustand/middleware";
import axios from "axios";

const counterStore = create(
  persist(
    devtools(
      immer((set) => ({
        count: 0,
        users: [],

        incrementCount: () => {
          set((state) => {
            if (state.count < 15) state.count++;
          });
        },

        decrementCount: () => {
          set((state) => {
            if (state.count > 0) state.count--;
          });
        },

        resetCount: () => {
          set((state) => {
            state.count = 0;
          });
        },


        incrementByFive: () => {
          set((state) => {
            const newCount = state.count + 5;
            state.count = newCount > 15 ? 15 : newCount;
          });
        },

        decrementByFive: () => {
          set((state) => {
            const newCount = state.count - 5;
            state.count = newCount < 0 ? 0 : newCount;
          });
        },

          
          getUsers: () => {
            axios("https://jsonplaceholder.typicode.com/users").then(
              ({ data }) => {
                set((state) => {
                  state.users = data;
                });
              }
            );
          },
        }
    ))
    )
  )
);
export default counterStore;
