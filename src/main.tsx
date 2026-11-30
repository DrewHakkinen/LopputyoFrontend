import App from './App.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import CustomerList from './components/CustomerList.tsx';
import TrainingList from './components/TrainingList.tsx';
import Error from './components/Error.tsx';
import React from 'react';
import ReactDOM from 'react-dom/client';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        element: <CustomerList />,
        index: true
      },
      {
        path: "trainingList",
        element: <TrainingList />,
        errorElement: <Error />,
      },
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
