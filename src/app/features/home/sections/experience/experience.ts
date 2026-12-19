import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {

  responsibilities = [
    {
      title: 'Enterprise Application Migration',
      description:
        'Contributing to the migration of legacy application workflows into a modern C#/.NET integrated framework.'
    },
    {
      title: 'Automation & Engineering',
      description:
        'Developing PowerShell and CMD scripts to automate repetitive execution and testing workflows.'
    },
    {
      title: 'Testing & Integration',
      description:
        'Validating jobs in virtual machine environments, troubleshooting issues, and integrating tested solutions into the framework.'
    },
    {
      title: 'Production Delivery',
      description:
        'Contributing to production-ready implementations with a focus on reliability, maintainability, and reducing manual effort.'
    }
  ];

  technologies = [
    'C#',
    '.NET',
    'PowerShell',
    'CMD',
    'Virtual Machines',
    'Git',
    'Application Integration'
  ];
}