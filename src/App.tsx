import { Sidebar } from './components/Sidebar';
import { ChatList } from './components/ChatList';
import { ChatWindow } from './components/ChatWindow';

function App() {
  return (
    <div className="app-container">
      <div className="top-bar">
        <div className="search-box">
          <input type="text" placeholder="Search (Ctrl+E)" />
        </div>
        <div className="top-bar-user">
          <div className="avatar">J</div>
        </div>
      </div>
      <div className="main-content">
        <Sidebar />
        <ChatList />
        <ChatWindow />
      </div>
    </div>
  );
}

export default App;
