import {createBrowserRouter} from 'react-router';

import Home from '../components/Home';
import LampuSuhu from '../components/LampuSuhu';
import UserList from '../components/UserList';
import ProductDetail from '../components/ProductDetail';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/lampu-suhu",
        element: <LampuSuhu />
    },
    {
        path: "/user-list",
        element: <UserList />
    },
    {
        path: "/products/:id",
        element: <ProductDetail />
    },
]);

