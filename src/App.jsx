
import { BrowserRouter, Route, Routes } from "react-router";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Body from "./components/Body";
import ProtectedRoute from "./components/ProtectedRoute";

import { Provider } from "react-redux";
import appStore from "./utils/appStore";

import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import Connections from "./pages/Connections";
import Requests from "./pages/Requests";
import Premium from "./components/premium";

function App() {
  return (
    <Provider store={appStore}>
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/feed" element={<Feed />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/profile/view" element={<Profile />} />
                <Route path="/connections" element={<Connections />} />
                <Route path="/requests" element={<Requests />} />
                <Route path="/premium" element={<Premium/>}/>
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
  );
}

export default App;
