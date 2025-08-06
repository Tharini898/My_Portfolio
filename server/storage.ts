import { projects, experiences, contactMessages, type Project, type InsertProject, type Experience, type InsertExperience, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import * as fs from 'fs';
import * as path from 'path';

export interface IStorage {
  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: number): Promise<boolean>;
  loadProjectsFromFile(): Promise<void>;
  
  // Experiences
  getExperiences(): Promise<Experience[]>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  
  // Contact Messages
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private projects: Map<number, Project>;
  private experiences: Map<number, Experience>;
  private contactMessages: Map<number, ContactMessage>;
  private currentProjectId: number;
  private currentExperienceId: number;
  private currentMessageId: number;

  constructor() {
    this.projects = new Map();
    this.experiences = new Map();
    this.contactMessages = new Map();
    this.currentProjectId = 1;
    this.currentExperienceId = 1;
    this.currentMessageId = 1;
    
    // Initialize with sample data
    this.initializeData();
    
    // Load projects from JSON file
    this.loadProjectsFromFile();
  }

  async loadProjectsFromFile(): Promise<void> {
    try {
      const filePath = path.join(process.cwd(), 'projects-data.json');
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const projectsData = JSON.parse(fileContent);
        
        // Clear existing projects and load from file
        this.projects.clear();
        this.currentProjectId = 1;
        
        projectsData.forEach((project: any, index: number) => {
          const id = this.currentProjectId++;
          const projectWithTimestamps: Project = {
            id,
            title: project.title,
            description: project.description,
            day: project.day,
            difficulty: project.difficulty,
            status: project.status,
            progress: project.progress ?? null,
            code: project.code ?? null,
            tags: project.tags ?? null,
            imageUrl: project.imageUrl ?? null,
            githubUrl: project.githubUrl ?? null,
            livePreviewUrl: project.livePreviewUrl ?? null,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          this.projects.set(id, projectWithTimestamps);
        });
        
        console.log(`Loaded ${projectsData.length} projects from projects-data.json`);
      }
    } catch (error) {
      console.error('Error loading projects from file:', error);
    }
  }

  private initializeData() {
    // Sample projects data
    const sampleProjects: InsertProject[] = [
      {
        title: "Number Guessing Game",
        description: "An interactive number guessing game with hints and score tracking. Players try to guess a random number with feedback.",
        day: 1,
        difficulty: "Beginner",
        status: "Completed",
        progress: 100,
        code: `# Number Guessing Game
import random

def number_guessing_game():
    """Interactive number guessing game with hints and scoring"""
    
    print("🎯 Welcome to the Number Guessing Game!")
    print("I'm thinking of a number between 1 and 100...")
    
    # Generate random number
    secret_number = random.randint(1, 100)
    attempts = 0
    max_attempts = 7
    
    while attempts < max_attempts:
        try:
            # Get user input
            guess = int(input(f"\\nAttempt {attempts + 1}/{max_attempts}: Enter your guess: "))
            attempts += 1
            
            # Check guess
            if guess == secret_number:
                print(f"🎉 Congratulations! You guessed it in {attempts} attempts!")
                score = max(100 - (attempts - 1) * 10, 10)
                print(f"Your score: {score}/100")
                break
            elif guess < secret_number:
                print("📈 Too low! Try a higher number.")
            else:
                print("📉 Too high! Try a lower number.")
                
            # Provide hints
            if attempts == max_attempts // 2:
                if secret_number % 2 == 0:
                    print("💡 Hint: The number is even!")
                else:
                    print("💡 Hint: The number is odd!")
                    
        except ValueError:
            print("❌ Please enter a valid number!")
            
    else:
        print(f"\\n💔 Game Over! The number was {secret_number}")
        
    # Ask to play again
    play_again = input("\\n🔄 Would you like to play again? (y/n): ")
    if play_again.lower() == 'y':
        number_guessing_game()
    else:
        print("👋 Thanks for playing!")

# Run the game
if __name__ == "__main__":
    number_guessing_game()`,
        tags: ["Random", "Input/Output", "Loops"],
        imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        githubUrl: "https://github.com/example/number-guessing-game",
      },
      {
        title: "Snake Game with Pygame",
        description: "Classic Snake game implementation using Pygame with collision detection, scoring system, and smooth animations.",
        day: 20,
        difficulty: "Intermediate",
        status: "In Progress",
        progress: 60,
        code: `# Snake Game with Pygame
import pygame
import random
import sys

# Initialize Pygame
pygame.init()

# Game constants
WINDOW_WIDTH = 800
WINDOW_HEIGHT = 600
GRID_SIZE = 20
GRID_WIDTH = WINDOW_WIDTH // GRID_SIZE
GRID_HEIGHT = WINDOW_HEIGHT // GRID_SIZE

# Colors
BLACK = (0, 0, 0)
GREEN = (0, 255, 0)
RED = (255, 0, 0)
WHITE = (255, 255, 255)

class Snake:
    def __init__(self):
        self.positions = [(GRID_WIDTH//2, GRID_HEIGHT//2)]
        self.direction = (1, 0)
        
    def move(self):
        head = self.positions[0]
        new_head = (head[0] + self.direction[0], head[1] + self.direction[1])
        self.positions.insert(0, new_head)
        
    def grow(self):
        pass  # Don't remove tail when growing
        
    def check_collision(self):
        head = self.positions[0]
        # Check wall collision
        if (head[0] < 0 or head[0] >= GRID_WIDTH or 
            head[1] < 0 or head[1] >= GRID_HEIGHT):
            return True
        # Check self collision
        return head in self.positions[1:]

class Game:
    def __init__(self):
        self.screen = pygame.display.set_mode((WINDOW_WIDTH, WINDOW_HEIGHT))
        pygame.display.set_caption("Snake Game")
        self.clock = pygame.time.Clock()
        self.snake = Snake()
        self.food = self.generate_food()
        self.score = 0
        
    def generate_food(self):
        while True:
            food = (random.randint(0, GRID_WIDTH-1), random.randint(0, GRID_HEIGHT-1))
            if food not in self.snake.positions:
                return food
                
    def run(self):
        running = True
        while running:
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False
                elif event.type == pygame.KEYDOWN:
                    self.handle_input(event.key)
                    
            self.update()
            self.draw()
            self.clock.tick(10)
            
        pygame.quit()
        sys.exit()
        
    def handle_input(self, key):
        # Implementation continues...
        pass
        
    def update(self):
        # Game logic continues...
        pass
        
    def draw(self):
        # Rendering logic continues...
        pass

if __name__ == "__main__":
    game = Game()
    game.run()`,
        tags: ["Pygame", "OOP", "Game Logic"],
        imageUrl: "https://images.unsplash.com/photo-1555066931-bf19f8fd1085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      },
      {
        title: "Stock Price Analyzer",
        description: "Web scraping and data analysis tool for stock prices with visualization using matplotlib and pandas.",
        day: 45,
        difficulty: "Advanced",
        status: "Planned",
        progress: 0,
        tags: ["Web Scraping", "Pandas", "Matplotlib"],
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      },
    ];

    // Sample experiences data
    const sampleExperiences: InsertExperience[] = [
      {
        title: "Data Analyst",
        company: "Sumathi Holdings",
        period: "Aug 2024 - Present",
        description: "Extract, gather and transform data from various sources including financial systems, databases and spreadsheets. Develop and execute data analysis scripts or queries to identify trends, anomalies and irregularities. Create data visualizations and presentations to effectively communicate audit findings and insights to management and Board of Directors. Develop and implement continuous monitoring dashboards and solutions.",
        type: "experience",
        isActive: true,
      },
      {
        title: "Data Analyst",
        company: "Research Intelligence Unit",
        period: "Jun 2023 - Jul 2024",
        description: "Conducted economic data analysis using SQL, Excel, and Python to develop machine learning models for forecasting. Collaborated with economists to deploy models for real-time decision-making and communicated insights through reports. Designed and implemented Power BI dashboards to visualize economic trends and key features.",
        type: "experience",
        isActive: false,
      },
      {
        title: "Actuarial Intern",
        company: "AIA Sri Lanka",
        period: "Oct 2022 - Jan 2023",
        description: "Completed projects on mode mix, SI mix summaries, and time series analysis, enhancing data science and actuarial science knowledge. Developed teamwork and collaboration skills by working closely with team members on project tasks and objectives.",
        type: "experience",
        isActive: false,
      },
      {
        title: "MSc in Data Science",
        company: "Coventry University",
        period: "Current",
        description: "Key Modules: Programming for Data Science (Python, SQL, Spark, Scala), Data Visualization and Communication, Data Mining, Machine Learning, Big Data Analytics, Artificial Intelligence, Information Retrieval, and Capstone Project. Building expertise in advanced ML techniques, cloud deployment, and neural network applications.",
        type: "education",
        isActive: true,
      },
      {
        title: "BSc Honours in Mathematical Finance",
        company: "University of Colombo",
        period: "Feb 2019 - May 2023",
        description: "Completed core subjects in Statistics, Computer Science, Financial Mathematics, and Pure Mathematics building a strong analytical and quantitative foundation. Specialized in Industrial Statistics and Mathematical Finance.",
        type: "education",
        isActive: false,
      },
      {
        title: "100 Days of Python Challenge",
        company: "Angela Yu - Udemy",
        period: "2024 - Present",
        description: "Comprehensive Python programming course covering fundamentals to advanced topics including web development, data science, automation, and interactive applications. Each day brings new challenges and project implementations.",
        type: "education",
        isActive: true,
      },
    ];

    // Initialize projects
    sampleProjects.forEach(project => {
      const id = this.currentProjectId++;
      const projectWithTimestamps: Project = {
        id,
        title: project.title,
        description: project.description,
        day: project.day,
        difficulty: project.difficulty,
        status: project.status,
        progress: project.progress ?? null,
        code: project.code ?? null,
        tags: project.tags ?? null,
        imageUrl: project.imageUrl ?? null,
        githubUrl: project.githubUrl ?? null,
        livePreviewUrl: project.livePreviewUrl ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.projects.set(id, projectWithTimestamps);
    });

    // Initialize experiences
    sampleExperiences.forEach(experience => {
      const id = this.currentExperienceId++;
      const experienceWithId: Experience = {
        id,
        title: experience.title,
        company: experience.company,
        period: experience.period,
        description: experience.description,
        type: experience.type,
        isActive: experience.isActive ?? null,
      };
      this.experiences.set(id, experienceWithId);
    });
  }

  // Projects methods
  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => a.day - b.day);
  }

  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = this.currentProjectId++;
    const project: Project = {
      id,
      title: insertProject.title,
      description: insertProject.description,
      day: insertProject.day,
      difficulty: insertProject.difficulty,
      status: insertProject.status,
      progress: insertProject.progress ?? null,
      code: insertProject.code ?? null,
      tags: insertProject.tags ?? null,
      imageUrl: insertProject.imageUrl ?? null,
      githubUrl: insertProject.githubUrl ?? null,
      livePreviewUrl: insertProject.livePreviewUrl ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: number, updates: Partial<InsertProject>): Promise<Project | undefined> {
    const existing = this.projects.get(id);
    if (!existing) return undefined;

    const updated: Project = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: number): Promise<boolean> {
    return this.projects.delete(id);
  }

  // Experiences methods
  async getExperiences(): Promise<Experience[]> {
    return Array.from(this.experiences.values());
  }

  async createExperience(insertExperience: InsertExperience): Promise<Experience> {
    const id = this.currentExperienceId++;
    const experience: Experience = {
      id,
      title: insertExperience.title,
      company: insertExperience.company,
      period: insertExperience.period,
      description: insertExperience.description,
      type: insertExperience.type,
      isActive: insertExperience.isActive ?? null,
    };
    this.experiences.set(id, experience);
    return experience;
  }

  // Contact messages methods
  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = this.currentMessageId++;
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
