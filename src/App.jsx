import React from 'react';
import './App.css';
import { useNotification } from './context/NotificationContext';
import Notification from './components/Notification';

function App() {
  const { showNotification } = useNotification();

  return (
    <div className="App">
      <Notification />

      <h1><code>useContext()</code> <code>setTimeout()</code></h1>
      
      <div className="card">
        <button onClick={() => showNotification('Success:Action completed!', 'success')}>
          Show Success Notification
        </button>
        <button onClick={() => showNotification('Error:Something went wrong!', 'error')}>
          Show Error Notification
        </button>
      </div>

    </div>
  );
}

export default App;
