import React, { useState, useEffect } from 'react'; // Importing necessary dependencies from React
import { useParams } from 'react-router-dom'; 


function Todos() { 
  const [todos, setTodos] = useState([]); // Initializing a state variable called todos and a function to update it called setTodos
  const [sortBy, setSortBy] = useState('id'); // Initializing a state variable called sortBy and a function to update it called setSortBy
  const {iduser} = useParams(); // Extracting the user ID from the URL using the useParams hook
  const user= JSON.parse(localStorage.getItem('user')); // Retrieving user data from local storage

  useEffect(() => { // Using the useEffect hook to fetch the user's todos when the component mounts or when the user ID changes
    fetch(`https://jsonplaceholder.typicode.com/todos?userId=${iduser}`) // Fetching todos from the API using the user ID
      .then((response) => response.json()) // Converting the response to JSON
      .then((data) => { // Updating the todos state variable with the fetched data
        setTodos(data);
      })
      .catch((error) => {
        console.error('Error fetching todos:', error);
      });
  }, [iduser]);

  function handleCheckboxChange(todo) { // Defining a function to handle checkbox changes
    const updatedTodos = todos.map((t) => { // Updating the completed status of the clicked todo
      if (t.id === todo.id) {
        return {
          ...t,
          completed: !t.completed,
        };
      }
      return t;
    });
    setTodos(updatedTodos); // Updating the todos state variable with the updated data
  }

  function handleSortByChange(event) { // Defining a function to handle sort by changes
    setSortBy(event.target.value); // Updating the sortBy state variable with the selected value
  }

  function sortTodos() { // Defining a function to sort todos based on the selected sortBy value
    const sortedTodos = [...todos]; // Creating a copy of the todos array to avoid mutating the original array
    switch (sortBy) { // Sorting the todos based on the selected sortBy value
      case 'id':
        sortedTodos.sort((a, b) => a.id - b.id);
        break
      case 'title':
        sortedTodos.sort((a, b) => a.title.localeCompare(b.title));
        break
      case 'completed':
        sortedTodos.sort((a, b) => a.completed - b.completed);
        break
      default:
        sortedTodos.sort(() => Math.random() - 0.5);
        break
    }
    setTodos(sortedTodos); // Updating the todos state variable with the sorted data
  }

  return ( // Rendering the Todos component
    <div className='login-container'>
      <h2>Todos for {user.name}</h2> {/* Displaying the user's name */}
      <div>
        <label htmlFor="sort-by">Sort by:</label>
        <select id="sort-by" value={sortBy} onChange={handleSortByChange}> {/* Displaying a dropdown to select the sort by value */}
          <option value="id">Id</option>
          <option value="title">Title</option>
          <option value="completed">Completed</option>
          <option value="random">Random</option>
        </select>
        <button onClick={sortTodos}>Sort</button> {/* Displaying a button to trigger the sort function */}
      </div>
      <p>
        {todos.map((todo) => ( // Displaying the todos as a list of checkboxes
          <p key={todo.id}>
            <label style={{marginTop:"30px", display:"flex", margin:"20px 20px"}}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleCheckboxChange(todo)}
              />
              {todo.title}
            </label>
          </p>
        ))}
      </p>
    </div>
  );
}

export default Todos; // Exporting the Todos component as a default export