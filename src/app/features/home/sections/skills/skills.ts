import { Component } from '@angular/core';

interface SkillCategory {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {

  categories: SkillCategory[] = [
    {
      number: '01',
      title: 'Programming Languages',
      description: 'Core programming and problem-solving',
      skills: [
        'Java',
        'C#',
        'JavaScript',
        'TypeScript',
        'Python',
        'SQL'
      ]
    },
    {
      number: '02',
      title: 'Backend Development',
      description: 'Application development and APIs',
      skills: [
        'Spring Boot',
        'Spring Security',
        '.NET',
        'ASP.NET Core',
        'Node.js',
        'Express.js',
        'REST APIs'
      ]
    },
    {
      number: '03',
      title: 'Frontend Development',
      description: 'Building interactive user experiences',
      skills: [
        'Angular',
        'React',
        'HTML5',
        'CSS3',
        'SCSS',
        'TypeScript'
      ]
    },
    {
      number: '04',
      title: 'Databases',
      description: 'Data modeling and persistence',
      skills: [
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Firebase'
      ]
    },
    {
      number: '05',
      title: 'Tools & Automation',
      description: 'Development workflows and scripting',
      skills: [
        'Git',
        'GitHub',
        'PowerShell',
        'CMD',
        'Visual Studio',
        'VS Code'
      ]
    },
    {
      number: '06',
      title: 'Engineering Concepts',
      description: 'Fundamentals and software architecture',
      skills: [
        'OOP',
        'Data Structures',
        'REST Architecture',
        'System Design',
        'Design Patterns',
        'Microservices'
      ]
    }
  ];

}