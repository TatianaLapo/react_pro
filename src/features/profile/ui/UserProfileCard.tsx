import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useGetUsersQuery } from '../api/profileApi';
import { useAuthContext } from 'shared/model/authContext';
import LogoutIcon from '@mui/icons-material/Logout';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { baseApi } from 'shared/api';

export const UserProfileCard = () => {
  const { accessToken, logout } = useAuthContext();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  console.log(accessToken);
  const {
    data: user,
    isLoading,
    isError,
  } = useGetUsersQuery(accessToken!, {
    skip: !accessToken,
  });

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError || !user) {
    return <Alert severity="error">Не удалось загрузить профиль</Alert>;
  }

  const handleLogout = () => {
    logout();
    dispatch(baseApi.util.resetApiState());
    navigate('/login');
  };

  return (
    <Card variant="outlined" sx={{ maxWidth: 480, mx: 'auto' }}>
      <CardContent>
        {/* Шапка профиля: аватар, имя, описание и роли */}

        <Stack
          direction="row"
          spacing={2.5}
          sx={{ mb: 2, alignItems: 'center' }}
        >
          {!!user && (
            <Avatar
              src={user.avatarPath}
              alt={user.name}
              sx={{ width: 80, height: 80 }}
            />
          )}
          <Box>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
              {user.name}
            </Typography>

            {user.about && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {user.about}
              </Typography>
            )}

            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
              {user.roles?.map(role => (
                <Chip
                  key={role}
                  label={role}
                  size="small"
                  color={role === 'ADMIN' ? 'primary' : 'default'}
                />
              ))}
            </Stack>
          </Box>
        </Stack>

        <Divider sx={{ my: 2 }} />

        <List disablePadding dense>
          <ListItem disableGutters>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <EmailOutlinedIcon fontSize="small" color="action" />
            </ListItemIcon>
            <ListItemText primary="Email" secondary={user.email} />
          </ListItem>

          <ListItem disableGutters>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <PhoneOutlinedIcon fontSize="small" color="action" />
            </ListItemIcon>
            <ListItemText
              primary="Телефон"
              secondary={user.phone || 'Не указан'}
            />
          </ListItem>

          <ListItem disableGutters>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <BadgeOutlinedIcon fontSize="small" color="action" />
            </ListItemIcon>
            <ListItemText
              primary="ID пользователя"
              secondary={user.id}
              slotProps={{
                secondary: { sx: { fontFamily: 'monospace', fontSize: 12 } },
              }}
            />
          </ListItem>
        </List>

        <Divider sx={{ my: 2 }} />

        <Stack direction="row" spacing={1.5}>
          <Chip
            icon={<FavoriteBorderIcon />}
            label={`Лайки: ${user.likes?.length}`}
            variant="outlined"
          />
          <Chip
            icon={<BookmarkBorderIcon />}
            label={`Избранное: ${user.favoritesPost?.length}`}
            variant="outlined"
          />
        </Stack>
      </CardContent>
      {/* Кнопка выхода */}

      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          type="button"
          variant="outlined"
          color="error"
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
        >
          Выйти
        </Button>
      </CardActions>
    </Card>
  );
};
