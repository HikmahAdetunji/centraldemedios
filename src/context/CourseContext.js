import { createContext,useContext,useEffect,useMemo,useState } from 'react';
import { allLessons } from '../data/CourseData';
const CourseContext=createContext();
export const CourseProvider=({children})=>{const [completed,setCompleted]=useState(()=>JSON.parse(localStorage.getItem('scriptcraft-completed')||'[]'));useEffect(()=>localStorage.setItem('scriptcraft-completed',JSON.stringify(completed)),[completed]);const value=useMemo(()=>({completed,toggleComplete:id=>setCompleted(c=>c.includes(id)?c.filter(x=>x!==id):[...c,id]),isComplete:id=>completed.includes(id),progress:Math.round(completed.length/allLessons.length*100)}),[completed]);return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>};
export const useCourse=()=>useContext(CourseContext);