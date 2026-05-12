import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Dashboard from "./pages/Dashboard/Dashboard"
import Transactions from "./pages/Transaction/Transaction";
import Support from "./pages/Support/Support"
import SignUp from "./pages/auth/SignUp/SignUp";
import SignIn from "./pages/auth/SignIn/SignIn";
import RegisterEmailVerify from "./pages/auth/RegisterEmailVerify/RegisterEmailVerify";
import RegisterSuccess from "./pages/auth/RegisterSuccess/RegisterSuccess";
import ForgotPassword from "./pages/auth/ForgotPassword/ForgotPassword";
import ForgetPasswordSent from "./pages/auth/ForgotPasswordSent/ForgotPasswordSent";
import ResetPasswordSuccess from "./pages/auth/ResetPasswordSuccess/ResetPasswordSuccess";
import ResetPassword from "./pages/auth/ResetPassword/ResetPassword";
import { QueryClient, QueryClientProvider } from "react-query";
import { ReactQueryDevtools } from 'react-query/devtools'
import ProtectedRouter from "./components/Auth/ProtectedRoute";
import AlreadySigninRoute from "./components/Auth/AlreadySigninRoute";


function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRouter >
          <Dashboard />
        </ProtectedRouter>
      )
    },
    {
      path: "/transactions",
      element: (
        <ProtectedRouter>
          <Transactions />
        </ProtectedRouter>
      )
    },
    {
      path: "/support",
      element: (
        <ProtectedRouter>
          <Support />
        </ProtectedRouter>
      )
    },
    {
      path: "/signup",
      element: (
        <AlreadySigninRoute>
          <SignUp />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/signin",
      element: (
        <AlreadySigninRoute>
          <SignIn />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/register-email-verify/:email",
      element: (
        <AlreadySigninRoute>
          <RegisterEmailVerify />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/email-verify/:token",
      element: (
        <AlreadySigninRoute>
          <RegisterSuccess />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/forgot-password",
      element: (
        <AlreadySigninRoute>
          <ForgotPassword />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/forgot-success/:email",
      element: (
        <AlreadySigninRoute>
          <ForgetPasswordSent />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/forgot-password-verify/:token",
      element: (
        <AlreadySigninRoute>
          <ResetPassword />
        </AlreadySigninRoute>
      )
    },
    {
      path: "/reset-password-success",
      element: (
        <AlreadySigninRoute>
          <ResetPasswordSuccess />
        </AlreadySigninRoute>
      )
    }

  ]);

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
