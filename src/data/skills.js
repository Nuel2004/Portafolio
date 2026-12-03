import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiHtml5,
  SiCss,
  SiPhp,
  SiLaravel,
  SiGit,
  SiGithub,
  SiFigma,
  SiVite,
  SiObsidian,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: SiReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Three.js', icon: SiThreedotjs },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'PHP', icon: SiPhp },
      { name: 'Laravel', icon: SiLaravel },
    ],
  },
  {
    title: 'Herramientas',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Figma', icon: SiFigma },
      { name: 'Vite', icon: SiVite },
      { name: 'Obsidian', icon: SiObsidian },
    ],
  },
]
