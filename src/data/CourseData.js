export const modules = [
  { id: '01', title: 'Understanding YouTube Scriptwriting', desc: 'Build the foundation: audience, format, voice and viewer psychology.', lessons: [['01', 'What makes a YouTube script different?', 12], ['02', 'The scriptwriter’s role in performance', 10], ['03', 'Formats, audiences and channel voice', 14], ['04', 'Why viewers keep watching', 11]] },
  { id: '02', title: 'Research & Idea Development', desc: 'Find the angle worth clicking, then gather proof that earns attention.', lessons: [['01', 'Research with a viewer’s curiosity', 13], ['02', 'Find an angle with real tension', 15], ['03', 'Source notes that make writing easier', 9]] },
  { id: '03', title: 'Hooks & Introductions', desc: 'Open with clarity, intrigue and a promise your video can keep.', lessons: [['01', 'The anatomy of a strong hook', 14], ['02', 'Writing introductions without throat-clearing', 12], ['03', 'Hook teardown workshop', 18]] },
  { id: '04', title: 'Storytelling & Structure', desc: 'Turn information into a sequence viewers feel compelled to follow.', lessons: [['01', 'Build a narrative spine', 16], ['02', 'Make every section earn the next', 13], ['03', 'Structure a video essay', 19]] },
  { id: '05', title: 'Retention, Pacing & Transitions', desc: 'Use momentum, pattern breaks and smooth bridges to hold attention.', lessons: [['01', 'Pacing on the page', 11], ['02', 'Transitions that create momentum', 14], ['03', 'Retention editing pass', 17]] },
  { id: '06', title: 'Writing the Full Script', desc: 'Move from outline to a clear, recording-ready draft.', lessons: [['01', 'Drafting efficiently', 14], ['02', 'Writing for the spoken voice', 13], ['03', 'The full-script workflow', 20]] },
  { id: '07', title: 'Editing & Improving Scripts', desc: 'Diagnose weak moments and sharpen every line for delivery.', lessons: [['01', 'Self-editing your first draft', 15], ['02', 'Give and use creative feedback', 12]] },
  { id: '08', title: 'Building Your Portfolio & Getting Paid', desc: 'Package your work and begin showing clients what you can do.', lessons: [['01', 'Portfolio pieces that prove ability', 16], ['02', 'Working with creators', 14], ['03', 'Pitching your scriptwriting services', 18]] }
];

export const allLessons = modules.flatMap((m) =>
  m.lessons.map(([id, title, duration]) => ({
    id: `${m.id}-${id}`,
    moduleId: m.id,
    lessonId: id,
    title,
    duration,
    module: m.title
  }))
);

export const getLesson = (moduleId, lessonId) =>
  allLessons.find((l) => l.moduleId === moduleId && l.lessonId === lessonId);
