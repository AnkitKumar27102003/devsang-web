
import { BrowserRouter, Route, Routes } from "react-router";

import Login from "./pages/Login";
import Body from "./components/Body";
import ProtectedRoute from "./components/ProtectedRoute";

import { Provider } from "react-redux";
import appStore from "./utils/appStore";

import Feed from "./pages/Feed";
import Profile from "./pages/Profile";

function App() {
  return (
    <Provider store={appStore}>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Body />}>

            {/* Public Route */}
            <Route path="login" element={<Login />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route index element={<Feed />} />
              <Route path="profile" element={<Profile />} />
            </Route>

          </Route>

        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
