import { Link } from 'react-router-dom';

export default function Footer() {
    return  (
<footer>
    <div className="footer-grid">
        <div>
            <div className="brand"><span>✦</span>ScriptCraft</div>
            <p>Practical YouTube scriptwriting for work worth watching.</p>
            </div>
            <div><b>Explore</b>
            <Link to="/">Home</Link>
            <Link to="/curriculum">Curriculum</Link>
            <Link to="/about">About</Link></div>
            <div><b>Course</b>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/curriculum">Modules</Link>
            <Link to="/resources">Resources</Link></div>
            <div><b>Elsewhere</b>
            <a href="#instagram">Instagram</a>
            <a href="#linkedin">LinkedIn</a>
            <a href="#youtube">YouTube</a></div>
            </div><div className="copyright">© 2026 ScriptCraft. Built for writers with something to say. 
                <span>Privacy · Terms</span>
                </div>
                </footer>
                );
            }
