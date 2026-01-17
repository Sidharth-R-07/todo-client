"use client";

import React, { useEffect, useState } from "react";
import { addNewTodo, getTodo } from "./api/todo.api";

export default function page() {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const result = await getTodo();
      setTodoList(result.data);
    };

    getData();
  }, []);
  const submit = async (data: any) => {
    await addNewTodo({
      todo,
    });
    setTodo("");
  };
  return (
    <>
      <form className="flex gap-2 w-full">
        <div className="px-24 py-24 flex flex-row w-full items-center justify-center gap-5 ">
          <input
            type="text"
            placeholder="Enter todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
          <button
            onClick={submit}
            className="bg-black py-2 text-white px-4 rounded"
          >
            Add
          </button>
        </div>
      </form>

      {todoList.map((todo) => {
        return (
          <div
            key={todo}
            className="w-full my-4 max-w-md mx-auto border border-gray-300 rounded-md px-4 py-2 text-center"
          >
            <h2 className="text-black text-lg">{todo}</h2>
          </div>
        );
      })}
    </>
  );
}
