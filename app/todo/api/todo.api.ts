const BASE_URL = "http://localhost:5000/todo";

export const addNewTodo = async (data: any) => {
  try {
    const result = await fetch(BASE_URL + "/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    console.log("RESULT", result);
  } catch (error) {
    console.log("ERROR IN ADD NEW TODO", error);
    throw error;
  }
};

export const getTodo = async () => {
  try {
    const result = await fetch(BASE_URL + "/get", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    return result.json();
  } catch (error) {
    console.log("ERROR IN ADD NEW TODO", error);
    throw error;
  }
};
