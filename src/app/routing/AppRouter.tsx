import { App } from 'app/App';
import { LoginPage } from 'pages/login';
import { ProfilePage } from 'pages/profile';
import { PublicPage } from 'pages/public';
import { RegistrationPage } from 'pages/registration';
import { SingOutPage } from 'pages/signOut';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<PublicPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="/signOut" element={<SingOutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registration" element={<RegistrationPage />} />
          <Route path="/public" element={<PublicPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
