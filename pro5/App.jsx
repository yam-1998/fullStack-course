import { Route, Routes } from 'react-router-dom';
import Comments from './component/Comments';
import Posts from './component/Posts';
import Login from './component/LogIn';
import NotFound from './component/NotFound';
import Users from './component/Users';
import Info from './component/Info';
import Todos from './component/Todos';
import Album from './component/Album';
import Photos from './component/Photos';

function App() {
  return (
    <div>
      <div>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/users/:iduser/" element={<Users/>} />
          <Route path="/users/:iduser/Posts" element={<Posts />}/>
          <Route path="/users/:iduser/info" element={<Info />} />
          <Route path="/users/:iduser/todos" element={<Todos />} />
          <Route path="/users/:iduser/album" element={<Album/>} />
          <Route path="/users/:iduser/album/:idalbum/photos" element={<Photos/>} />
          <Route path="/users/:iduser/Posts/:idpost/comments" element={<Comments/>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;