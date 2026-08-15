import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Curriculum from './pages/Curriculum';
import About from './pages/About';
import Resources from './pages/Resources';
import Dashboard from './pages/Dashboard';
import Lesson from './pages/Lesson';

export default function App(){ return <><Navbar/><main><Routes><Route path="/" element={<Home/>}/><Route path="/curriculum" element={<Curriculum/>}/><Route path="/about" element={<About/>}/><Route path="/resources" element={<Resources/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/course/:moduleId/:lessonId" element={<Lesson/>}/></Routes></main><Footer/></>; }
