import { useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { baseApi } from 'shared/api';
import { useAuthContext } from 'shared/model/authContext';

export const SignOut = () => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useLayoutEffect(() => {
    logout();
    dispatch(baseApi.util.resetApiState());
    navigate('/login', { replace: true });
  }, [logout, navigate, dispatch]);

  return null;
};
