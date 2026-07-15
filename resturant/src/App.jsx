import { useState } from 'react'
import "./App.css"
import Landing from './Pages/Landing/Landing'
import Contact from './Pages/Contact/Contact'
import {Routes , Route , BrowserRouter} from 'react-router-dom'
function App() {
  

  return (
    <>
    {/* هيك بنعمل DIFINE لل routes */}
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/about' element={<Landing/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </>
  );
}



export default App;


// hook => useHook => (react) usestate ,
// (react-router) useNavigate, (react-router) useParams, 
// (react-router) useLocation, (react-redux) useSelector, 
// (react-redux) useDispatch