import api, { useGetTokenMutation, useLoginUserMutation } from './apiClientRequests';

/* Для того чтобы поиграться с запросами на RTK query вам нужно:
1.  в main.tsx сделать следующие изменения  на :

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(api.middleware),
  });


const rootElement = document.getElementById('root');
if (rootElement) {
	ReactDOM.createRoot(rootElement).render(
		<React.StrictMode>
            <Provider store={store}>
                 <MyComponent />
	        </Provider>
		</React.StrictMode>
	);
} else {
	console.error('Element with id "root" not found');
}
   2. использовать MyComponent для игры
*/

const MyComponent = () => {
  const [getToken] = useGetTokenMutation();
  const [loginUser] = useLoginUserMutation();
  const handleSignup = async () => {
    try {
      const tokenResponse = await getToken(null).unwrap();
      const token = tokenResponse.access_token;
      void api;
      // console.log(token);

      const userInf = {
        email: 'dfff@example.com',
        password: 'lkjkjf',
        token: token,
      };
      const loginResponse = await loginUser(userInf).unwrap();
      void loginResponse;
      // console.log(loginResponse);
    } catch (error) {
      void error;
      // console.error('Error:', error);
    }
  };
  return <button onClick={handleSignup}>Sign Up</button>;
};

export default MyComponent;
