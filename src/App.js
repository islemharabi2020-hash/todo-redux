import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./redux/tasksSlice";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

const store = configureStore({ reducer: { tasks: tasksReducer } });

function App() {
  return (
    <Provider store={store}>
      <div className="container mt-5">
        <h1 className="mb-4">ToDo Redux App</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
