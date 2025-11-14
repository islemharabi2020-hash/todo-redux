import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  filter: "all"
};

export const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push({
        id: action.payload.id,
        description: action.payload.description,
        date: new Date().toLocaleString(), 
        isDone: false
      });
    },
    toggleTask: (state, action) => {
      const task = state.list.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const task = state.list.find(t => t.id === action.payload.id);
      if (task) task.description = action.payload.newDescription;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
