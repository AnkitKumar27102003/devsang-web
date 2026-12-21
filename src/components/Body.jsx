import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../features/userSlice'
import { useEffect, useState } from 'react'
import { apiError, isSessionError, readUser } from '../utils/apiResponse'

const Body = () => {
  const dispatch = useDispatch();
  const user = useSelector(store => store.user);
  const { pathname } = useLocation();
  const publicPage = pathname === "/login" || pathname === "/signup";
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    const controller = new AbortController();
    const { signal } = controller;
    axios.get(BASE_URL + "/profile/view", { withCredentials: true, signal, timeout: 10000 })
      .then(({ data }) => {
        if (signal.aborted) return;
        const user = readUser(data);
        if (user) dispatch(addUser(user));
        else setError("Unexpected profile response.");
      })
      .catch(err => {
        if (!signal.aborted && !isSessionError(err)) {
          setError(apiError(err, "Unable to restore your session."));
        }
      })
      .finally(() => {
        if (!signal.aborted) setReady(true);
      });
    return () => controller.abort();
  }, [dispatch]);


  return (
    <div className='flex flex-col min-h-dvh'>
      <Navbar/>

      <main className='flex-1'>
        {!ready ? <span className="loading loading-spinner block mx-auto my-10" aria-label="Checking session" /> :
          error && !user && !publicPage ? <div role="alert" className="alert alert-error">
            {error}
            <button className="btn btn-sm" onClick={() => window.location.reload()}>Retry</button>
          </div> : <Outlet/>}

      </main>

      <Footer/>
    </div>
  )
}

export default Body
