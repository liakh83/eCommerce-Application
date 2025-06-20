import { useNotifications } from '@toolpad/core/useNotifications';

const useNotify = () => {
  const notifications = useNotifications();
  return {
    success: (message: string, duration = 5000) => {
      notifications.show(message, {
        severity: 'success',
        autoHideDuration: duration,
      });
    },
    error: (message: string, duration = 5000) => {
      notifications.show(message, {
        severity: 'error',
        autoHideDuration: duration,
      });
    },
  };
};

export default useNotify;
