import { compose } from 'shared/lib/compose';
import { withAuthContext } from './Auth/useAuth';
import { withTheme } from './MUI';
import { withToastify } from './Toastify';

export const withProviders = compose(withAuthContext, withTheme, withToastify);
