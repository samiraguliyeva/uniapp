import './App.css'
import Sidebar from './components/Sidebar/Sidebar';
import SideNav from './components/SideNav/SideNav';
import Footer from './components/Footer/Footer';
import Students from './pages/Students/Students';
import Student from './pages/Student/Student';
import Teachers from './pages/Teachers/Teachers';
import NotFound from './pages/NotFound/NotFound';
import Home from './pages/Home/Home';
import CreateStudent from './pages/CreateStudent/CreateStudent';


import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';
import EditStudent from './pages/EditStudent/EditStudent';


function App() {
  return (
    <>
      <h1>University Application</h1>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/students' element={<Students />} />
          <Route path='/createstudents' element={<CreateStudent />} />
          <Route path='/edit/:id' element={<EditStudent />} />
          <Route path='/students/:id' element={<Student />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App

