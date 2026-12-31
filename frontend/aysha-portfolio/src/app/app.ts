import { Component, computed, signal } from '@angular/core';

type ProjectFilter = 'all' | 'fullstack' | 'ai';

interface PortfolioProject {
  title: string;
  category: Exclude<ProjectFilter, 'all'>;
  label: string;
  description: string;
  stack: string[];
  status: string;
  highlights: string[];
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly name = 'Aysha Fathima';
  protected readonly email = 'fathimaayesha994@gmail.com';
  protected readonly resumeUrl = '/Aysha-Fathima-Resume.pdf';
  protected readonly githubUrl = 'https://github.com/Aysha-Fathima';
  protected readonly linkedInUrl = 'https://www.linkedin.com/in/aysha-fathima-052037244/';
  protected readonly currentYear = new Date().getFullYear();

  protected readonly filters: { label: string; value: ProjectFilter }[] = [
    { label: 'All work', value: 'all' },
    { label: 'Full-stack', value: 'fullstack' },
    { label: 'AI & machine learning', value: 'ai' }
  ];

  protected readonly projects: PortfolioProject[] = [
    {
      title: 'Enterprise tax platform',
      category: 'fullstack',
      label: 'Production · Client-facing',
      description: 'Contributed to a live enterprise tax platform at KPMG, delivering features across Angular interfaces and .NET services.',
      stack: ['Angular', '.NET Core', 'C#', 'SQL', 'REST APIs'],
      status: '10+ production features',
      highlights: [
        'Delivered more than 10 production features for a live client-facing platform',
        'Built bulk document upload, Excel-driven mapping, validation, and workflow integrations',
        'Improved API documentation with OpenAPI and Swagger; resolved production issues',
        'Client and project details intentionally omitted'
      ]
    },
    {
      title: 'MCP tools for GenAI',
      category: 'fullstack',
      label: 'Professional work · KPMG',
      description: 'Implemented .NET Model Context Protocol tools that expose application capabilities to LLM-powered workflows.',
      stack: ['.NET', 'C#', 'MCP', 'GenAI', 'REST APIs'],
      status: 'Associate Consultant',
      highlights: [
        'Built MCP tools in .NET to make application functionality available to AI workflows',
        'Connected application APIs with MCP-based tool interactions',
        'Focus: useful, secure integration between existing systems and GenAI applications'
      ]
    },
    {
      title: 'Eat Smart Insight',
      category: 'ai',
      label: 'Machine learning · Food recognition',
      description: 'Explored food recognition and recommendations using transfer learning, reaching 77% classification accuracy.',
      stack: ['Python', 'Machine learning', 'Transfer learning'],
      status: '77% accuracy',
      highlights: [
        'Built food recognition and recommendation models using transfer learning',
        'Reached 77% classification accuracy',
        'Applied machine-learning techniques to a practical food discovery problem'
      ]
    },
    {
      title: 'Dental caries detection',
      category: 'ai',
      label: 'Machine learning · Research collaboration',
      description: 'Developed a model for dental caries detection in collaboration with JSS Dental College.',
      stack: ['Python', 'Machine learning', 'Image analysis'],
      status: '93% prediction accuracy',
      highlights: [
        'Collaborated on a dental caries detection system with JSS Dental College',
        'Achieved 93% prediction accuracy for early-diagnosis support',
        'Explored how image-based machine learning can support clinical workflows'
      ]
    },
    {
      title: 'Computer vision projects',
      category: 'ai',
      label: 'Deep learning · OCR',
      description: 'Built image-based prototypes for hand-sign and handwritten-digit recognition, plus an OCR system for extracting text from images.',
      stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Tesseract OCR'],
      status: '3 project explorations',
      highlights: [
        'Trained CNN models for hand-sign and handwritten-digit recognition',
        'Built an image OCR workflow with preprocessing and Tesseract',
        'Explored ANN, CNN, VGG16, MobileNet, and YOLO in deep-learning work'
      ]
    }
  ];

  protected readonly activeFilter = signal<ProjectFilter>('all');
  protected readonly isMenuOpen = signal(false);
  protected readonly isDarkMode = signal(false);
  protected readonly emailCopied = signal(false);
  protected readonly selectedProject = signal<PortfolioProject | null>(null);
  protected readonly visibleProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? this.projects
      : this.projects.filter((project) => project.category === filter);
  });

  protected setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  protected toggleTheme(): void {
    this.isDarkMode.update((dark) => !dark);
  }

  protected openProject(project: PortfolioProject): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.emailCopied.set(true);
    } catch {
      this.emailCopied.set(false);
    }
  }
}
