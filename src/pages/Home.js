import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Search,
  PenTool,
  Briefcase,
  ChevronDown,
  Play,
  Check,
  Quote,
} from 'lucide-react';
import { useState } from 'react';
import { modules } from '../data/CourseData';
import ModuleAccordion from '../components/ModuleAccordion';
import ProgressRing from '../components/ProgressRing';
import ScriptPreview from '../components/ScriptPreview';

const benefits = [
  [
    '01',
    'Learn What Works',
    'Understand hooks, storytelling, pacing, transitions, retention and payoffs – the elements that give viewers a reason to keep watching.',
  ],
  [
    '02',
    'Build a Repeatable Process',
    'Learn how to move from topic research and outlining to drafting, editing and delivering a polished script without feeling stuck.',
  ],
  [
    '03',
    'Write Across Niches',
    'Discover how to adapt your writing for different creators, audiences, subjects and styles.',
  ],
  [
    '04',
    'Build a Portfolio',
    'Complete practical projects that demonstrate your scriptwriting ability.',
  ],
  [
    '05',
    'Prepare for Paid Work',
    'Learn how to find clients, understand briefs, price your services, handle revisions and position yourself for your first paid scriptwriting opportunity.',
  ],
];

const faqs = [
  'Do I need previous writing experience?',
  'How long will the course take?',
  'Is the course self-paced?',
  'Will I build a portfolio?',
  'Can I become a freelance scriptwriter after the course?',
  'What type of YouTube videos does the course cover?',
];

export default function Home() {
  const [faq, setFaq] = useState(null);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Master <em> YouTube </em> Scriptwriting.</h1>
          <p className="lede">
           The complete course for <strong>aspiring scriptwriters and creators </strong> who want to write scripts that hook viewers in seconds, hold their attention all the way through, and build a career (or channel)  around great writing.
          </p>
          <div className="actions">
            <Link className="button" to="/dashboard">
              Start Learning <ArrowRight size={17} />
            </Link>
            <Link className="text-link" to="/curriculum">
              Explore Curriculum
            </Link>
          </div>
          <div className="trust">
            <span>
              <Check size={15} />
              Practical lessons
            </span>
            <span>
              <Check size={15} />
              Portfolio projects
            </span>
            <span>
              <Check size={15} />
              At your own pace
            </span>
          </div>
        </div>

        <div className="hero-visual">
          
        </div>
      </section>


      <section className="section cream">
        <div className="split-heading">
          <div>
            <p className="eyebrow difference-eyebrow">WHY THIS COURSE</p>
            <h2>Writing Is Only Half the Job.</h2>
          </div>
          <p>
            Scripts are built for a voice, a screen and an audience ready to
            click away. Learn to shape the entire viewing experience, not just
            nice sentences.
          </p>
        </div>
        <div className="benefits">
          {benefits.map((b, i) => (
            <article className="benefit" key={b[0]}>
              <span>{b[0]}</span>
              <div className="benefit-icon">
                {[<BookOpen />, <Search />, <PenTool />, <Briefcase />, <ArrowRight />][i]}
              </div>
              <h3>{b[1]}</h3>
              <p>{b[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey">
        <div className="center-heading">
          <p className="eyebrow">A CLEAR PATH</p>
          <h2>From blank page to work you can show.</h2>
        </div>
        <div className="journey-path">
          <article>
            <b>01</b>
            <h3>Learn</h3>
            <p>Understand high-retention principles.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Analyse</h3>
            <p>See why successful scripts work.</p>
          </article>
          <article>
            <b>03</b>
            <h3>Write</h3>
            <p>Apply frameworks in practical exercises.</p>
          </article>
          <article>
            <b>04</b>
            <h3>Build</h3>
            <p>Create polished portfolio pieces.</p>
          </article>
        </div>
      </section>

      <section className="section lilac curriculum-preview">
        <div className="split-heading">
          <div>
            <p className="eyebrow">THE COURSE</p>
            <h2>Everything You Need to Become a Better YouTube Scriptwriter</h2>
          </div>
          <Link className="button ghost" to="/curriculum">
            View Full Curriculum <ArrowRight size={17} />
          </Link>
        </div>
        <div>
          {modules.slice(0, 4).map((m, i) => (
            <ModuleAccordion key={m.id} module={m} initial={i === 0} />
          ))}
        </div>
      </section>

      <section className="section dashboard-preview">
        <div className="split-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Learn like you're already on the job.</h2>
          </div>
          <p>
            Track lessons, complete assignments and shape each draft into
            portfolio work.
          </p>
        </div>
        <div className="app-mock">
          <aside>
            <b>SC</b>
            <span>Dashboard</span>
            <span className="active">My Course</span>
            <span>Assignments</span>
            <span>Resources</span>
          </aside>
          <div className="app-main">
            <small>MONDAY, 09 AUGUST</small>
            <h3>Welcome back, writer.</h3>
            <div className="app-progress">
              <ProgressRing value={32} />
              <p>
                <b>You're building momentum.</b>
                <br />
                8 of 25 lessons complete
              </p>
            </div>
            <div className="continue">
              <div>
                <small>CONTINUE LEARNING</small>
                <h4>Writing introductions without throat-clearing</h4>
                <p>Module 03 · 12 min</p>
                <Link to="/course/03/02">
                  Resume lesson <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="center-heading">
          <p className="eyebrow">WHO IT'S FOR</p>
          <h2>Built for two kinds of <em>writers</em>.</h2>
        </div>
        <div className="audience">
          {[
            ['Aspiring Scriptwriters', 'Start writing scripts professionally.'],
            ['Freelance Writers', 'Add YouTube scripts to your services.'],
            [
              'YouTube Creators',
              'Improve the structure and retention of your videos.',
            ],
            ['Career Switchers', 'Build a practical skill for freelance work.'],
          ].map((x) => (
            <article key={x[0]}>
              <h3>{x[0]}</h3>
              <p>{x[1]}</p>
            </article>
          ))}
        </div>
        <p className="not-for">
          This course isn't about shortcuts, AI-generated scripts or generic
          writing templates. You'll actually learn how professional scripts are
          developed.
        </p>
      </section>

      <section className="section instructor">
        <div className="portrait">
          <span>SC</span>
          <i>
            4+ years
            <br />
            in the room
          </i>
        </div>
        <div>
          <p className="eyebrow">MEET YOUR INSTRUCTOR</p>
          <h2>Learn From Real Scriptwriting Experience.</h2>
          <p className="lede">
            Built from more than four years of writing across niches, creators,
            video formats and audiences. Every lesson comes back to what happens
            on the page—and in the edit.
          </p>
          <blockquote>
            “I built this course around the process I wish I had when I started
            writing YouTube scripts.”
          </blockquote>
        </div>
      </section>

      <section className="section portfolio dark">
        <p className="eyebrow">THE OUTCOME</p>
        <h2>Don't Just Finish the Course. Leave With Proof You Can Write.</h2>
        <p>
          Complete portfolio-ready writing projects that show prospective clients
          exactly how you think.
        </p>
        <div className="portfolio-grid">
          {[
            'Video Essay Script',
            'Explainer Script',
            'Storytelling Script',
            'Creator-Style Script',
          ].map((t) => (
            <ScriptPreview key={t} title={t} />
          ))}
        </div>
        <Link className="button amber" to="/dashboard">
          Start Building Your Portfolio <ArrowRight size={17} />
        </Link>
      </section>

      <section className="section testimonials">
        <div className="center-heading">
          <p className="eyebrow">SOCIAL PROOF</p>
          <h2>Made to earn a place in your process.</h2>
        </div>
        <div className="quotes">
          {[
            '“Sample testimonial: a concise result or experience from a future student goes here.”',
            '“Sample testimonial: another perspective that can be replaced when the course launches.”',
            '“Sample testimonial: a third honest reaction to the practical course work.”',
          ].map((q, i) => (
            <article key={q}>
              <Quote />
              <p>{q}</p>
              <b>Sample student {i + 1}</b>
              <small>Replace with verified feedback</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section faq cream">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered.</h2>
        </div>
        <div>
          {faqs.map((q, i) => (
            <article key={q}>
              <button
                onClick={() => setFaq(faq === i ? null : i)}
                aria-expanded={faq === i}
              >
                {q}
                <ChevronDown />
              </button>
              {faq === i && (
                <p>
                  The course is designed to be practical and self-paced. You’ll
                  learn the process step by step, apply it in assignments, and
                  keep the work you create.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">READY WHEN YOU ARE</p>
        <h2>Your Next Great Script Starts Here.</h2>
        <p>
          Learn the system behind engaging YouTube scripts and start building
          work you're proud to put in your portfolio.
        </p>
        <Link className="button amber" to="/dashboard">
          Start Learning <ArrowRight size={17} />
        </Link>
        <Link className="text-link light" to="/curriculum">
          Explore the Curriculum
        </Link>
      </section>
    </>
  );
}
