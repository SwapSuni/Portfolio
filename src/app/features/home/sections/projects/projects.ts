import { Component } from '@angular/core';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  status: string;
  githubUrl: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {

  projects: Project[] = [
    {
      number: '01',
      title: 'SkillRush',
      category: 'FULL STACK WEB APPLICATION',
      description:
        'A job portal application designed to connect recruiters and job seekers through dedicated user experiences and role-based access.',
      technologies: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'Spring Data JPA',
        'MySQL'
      ],
      highlights: [
        'Role-based authentication and authorization',
        'Recruiter and job seeker profiles',
        'Secure authentication using BCrypt',
        'Database-driven job management'
      ],
      status: 'DEVELOPED',
      githubUrl: 'https://github.com/SwapSuni/SkillRush'
    },
    {
      number: '02',
      title: 'Twitter Clone',
      category: 'SOCIAL MEDIA APPLICATION',
      description:
        'A social media application inspired by Twitter, featuring user authentication, interactive functionality, and integrated payment capabilities.',
      technologies: [
        'MongoDB',
        'Express.js',
        'React',
        'Node.js',
        'Razorpay'
      ],
      highlights: [
        'OTP-based user verification',
        'Razorpay payment integration',
        'Full-stack MERN architecture',
        'Interactive social application workflows'
      ],
      status: 'DEVELOPED',
      githubUrl: 'https://github.com/SwapSuni/Twitter-Clone'
    }
  ];

}