const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

// Each item from the API looks like:
// { userId: 1, id: 1, title: "delectus aut autem", completed: false }
export async function fetchTodos() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }

  return await response.json();
}
