import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Root from './Layout/Root.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import HomeLayout from './layouts/HomeLayout.jsx';
import Home from './Pages/Home.jsx';
import CatagoryNews from './Pages/CatagoryNews.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "",
        Component: Home,
      },
      {
        path: "catagory/:id",
        Component: CatagoryNews,
        loader: ()=> fetch('/news.json')
      },
      
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
