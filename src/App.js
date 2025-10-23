import logo from './logo.svg';
import './App.css';
import ClassCounter from './Components/ClassCounter';
import FunctionCounter from './Components/FunctionCounter';

function App() {
  return (
    <div className="App">
      <h1 className="main-heading primary">Assignment-1np Counter Application</h1>
      <div className="counter-row">
        <ClassCounter />
        <FunctionCounter />
      </div>
    </div>
  );
}

export default App;
