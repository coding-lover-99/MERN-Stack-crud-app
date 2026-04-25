import AddUser from './AddUser/AddUser';
import './App.css';
import User from './getUser';
import Update from './updateUser/update'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <User />
    },
    {
      path: '/add',
      element: <AddUser />
    },
    {
      path: '/update/:id',
      element: <Update />
    }
  ])
  return (
    <div className="App ">
      <RouterProvider router={route} />;
    </div>
  );
}

export default App;
