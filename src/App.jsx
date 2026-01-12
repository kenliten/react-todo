import './App.css';
import LogoFreeCodeCamp from './components/LogoFreeCodeCamp';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="App">
      <LogoFreeCodeCamp />
      <div className="todo-list-main">
        <h1>My Tasks</h1>
        <TodoList />
      </div>
    </div>
  );
}

export default App;
