import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './Layout/MainLayout.jsx';
import Home from './Components/Home.jsx';
import AddCoffee from './Components/AddCoffee.jsx';
import UpdateCoffe from './Components/UpdateCoffe.jsx';
import Coffeedetails from './Components/Coffeedetails.jsx';
import SignIn from './Components/SignIn.jsx';
import SignUp from './Components/SignUp.jsx';
import AuthProvider from './Components/Context/AuthProvider.jsx';
import Users from './Components/users.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        loader: () => fetch('https://coffee-store-server-theta-lilac.vercel.app/coffees'),
        Component: Home
      },
      {
        path: '/addCoffee',
        Component: AddCoffee
      },
      {
        path: '/updateCoffee/:id',
        loader: ({ params }) => fetch(`https://coffee-store-server-theta-lilac.vercel.app/coffees/${params.id}`),
        Component: UpdateCoffe
      },
      {
        path: '/coffee/:id',
        loader: ({ params }) => fetch(`https://coffee-store-server-theta-lilac.vercel.app/coffees/${params.id}`),
        Component: Coffeedetails
      },
      {
        path: 'signin',
        Component: SignIn
      },
      {
        path: 'signup',
        Component: SignUp
      },
      {
        path: 'users',
        loader: () => fetch('https://coffee-store-server-theta-lilac.vercel.app/users'),
        Component: Users
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
