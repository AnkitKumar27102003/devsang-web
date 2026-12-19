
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
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/" element={<Feed />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile/view" element={<Profile />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
  );
}

export default App;
