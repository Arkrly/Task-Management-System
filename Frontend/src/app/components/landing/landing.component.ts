import { Component } from '@angular/core';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent {
  features = [
    {
      icon: 'assignment_turned_in',
      title: 'Task Management',
      description: 'Create, assign, and track tasks with ease. Keep your team organized and productive.'
    },
    {
      icon: 'people',
      title: 'Team Collaboration',
      description: 'Seamless collaboration between admins and employees. Real-time updates and notifications.'
    },
    {
      icon: 'analytics',
      title: 'Progress Tracking',
      description: 'Monitor project progress with detailed analytics and reporting capabilities.'
    },
    {
      icon: 'schedule',
      title: 'Deadline Management',
      description: 'Never miss a deadline with smart reminders and priority-based task organization.'
    },
    {
      icon: 'security',
      title: 'Secure Access',
      description: 'Role-based access control ensures data security and proper task delegation.'
    },
    {
      icon: 'mobile_friendly',
      title: 'Mobile Ready',
      description: 'Access your tasks anywhere, anytime with our responsive design.'
    }
  ];

  stats = [
    { number: '500+', label: 'Active Users' },
    { number: '10k+', label: 'Tasks Completed' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' }
  ];
}
