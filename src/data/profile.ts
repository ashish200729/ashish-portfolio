/** The one place for who Ashish is and how to reach him. The app, the SEO build, and the no-JavaScript fallback all read it. */
export const PROFILE = {
  name: 'Ashish Prajapati',
  /** Short role line on share cards. */
  role: 'AI agents & developer tools',
  jobTitle: 'AI Engineer, Agents & Developer Tools',
  headline: 'I build AI agents and the infrastructure they run on.',
  email: 'ashishp.292007@gmail.com',
  resume: '/Ashish_Prajapati_Resume.pdf',
  github: 'https://github.com/ashish200729',
  linkedin: 'https://www.linkedin.com/in/ashish-prajapati-95a77036a/',
  x: 'https://x.com/Ashishx29',
  location: 'Ahmedabad, India',
  availability: 'Open to a full-time founding or early engineering role',
  studying: 'B.E. in Information Technology, in progress',
} as const;

export const HIRE_MAILTO = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Engineering role')}`;
