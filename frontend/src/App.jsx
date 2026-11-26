import Sidebar from './components/sidebar.jsx';
import DashboardCard from './components/DashboardCard.jsx';
// Import the homework list component
import Homework from './components/Homework.jsx';
import './App.css';

function App() {
  return (
    <div className="app">

      <Sidebar />

      <main className="main-content">
        <h1>Homework Management</h1>
        <p>Welcome to your student dashboard!</p>
        <DashboardCard />
        <Homework />
      </main>

    </div>
  );
}

export default App;
