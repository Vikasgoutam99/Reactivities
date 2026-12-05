import { createBrowserRouter, Navigate } from 'react-router'
import App from '../layout/App'
import HomePage from '../../feature/home/HomePage'
import ActivityDashboard from '../../feature/activities/deshboard/ActivityDashboard'
import ActivityForm from '../../feature/activities/form/ActivityForm'
import ActivityDetailsPage from '../../feature/activities/details/ActivityDetailsPage'
import Counter from '../../feature/counter/Counter'
import TestErrors from '../../feature/errors/TestError'
import NotFound from '../../feature/errors/NotFound'
import ServerError from '../../feature/errors/ServerError'
import LoginForm from '../../feature/account/LoginForm'
import RequiredAuth from './RequiredAuth'
import RegisterForm from '../../feature/account/RegisterForm'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {element: <RequiredAuth/>, children: [
                { path: 'activities', element: <ActivityDashboard /> },
                { path: 'activities/:id', element: <ActivityDetailsPage /> },
                { path: 'createActivity', element: <ActivityForm key='create' /> },
                { path: 'manage/:id', element: <ActivityForm /> },
            ]},
            { path: '', element: <HomePage/> },
            { path: 'activities', element: <ActivityDashboard/> },
            { path: 'activities/:id', element: <ActivityDetailsPage/> },
            { path: 'createActivity', element: <ActivityForm key='create'/> },
            { path: 'manage/:id', element: <ActivityForm/> },
            { path: 'counter', element: <Counter/> },
            { path: 'errors', element: <TestErrors/> },
            { path: 'not-found', element: <NotFound /> },
            { path: 'server-error', element: <ServerError /> },
            { path: '*', element: <Navigate replace to='not-found' /> },
            { path: 'login', element: <LoginForm /> },
            { path: 'register', element: <RegisterForm /> },
        ]
    }
])