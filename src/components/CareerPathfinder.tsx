import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, 
  MessageCircle, 
  Target, 
  BookOpen, 
  Calendar,
  Download,
  Briefcase,
  GraduationCap,
  Code,
  Palette,
  TrendingUp,
  BarChart3,
  Users
} from 'lucide-react';

interface Course {
  title: string;
  url: string;
  platform: string;
  duration: string;
}

interface RoadmapWeek {
  week: number;
  task: string;
  focus: string;
  hours: number;
}

interface CareerResult {
  career_path: string;
  skills: string[];
  courses: Course[];
  roadmap: RoadmapWeek[];
  description: string;
  icon: string;
}

const CareerPathfinder = () => {
  const [userInfo, setUserInfo] = useState({
    name: '',
    background: '',
    interests: '',
    resumeFile: null as File | null
  });
  
  const [messages, setMessages] = useState<Array<{role: string, content: string}>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [careerResult, setCareerResult] = useState<CareerResult | null>(null);
  const [currentMessage, setCurrentMessage] = useState('');
  const { toast } = useToast();

  const careerIcons: Record<string, any> = {
    'Data Analyst': BarChart3,
    'UI/UX Designer': Palette,
    'Software Developer': Code,
    'Content Marketer': TrendingUp,
    'Business Analyst': Briefcase,
    'default': GraduationCap
  };

  const simulateCareerAnalysis = async (userInput: string): Promise<CareerResult> => {
    // Simulate AI analysis with realistic career data
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const careerOptions = [
      {
        career_path: "Data Analyst",
        skills: ["Excel", "SQL", "Python", "Power BI", "Statistics", "Data Visualization"],
        courses: [
          { title: "Excel for Data Analysis", url: "https://coursera.org/excel-data", platform: "Coursera", duration: "4 weeks" },
          { title: "SQL Fundamentals", url: "https://youtube.com/sql-basics", platform: "YouTube", duration: "6 hours" },
          { title: "Python for Data Science", url: "https://coursera.org/python-data", platform: "Coursera", duration: "8 weeks" },
          { title: "Power BI Complete Course", url: "https://udemy.com/powerbi", platform: "Udemy", duration: "12 hours" }
        ],
        roadmap: [
          { week: 1, task: "Excel Basics & Functions", focus: "Data manipulation fundamentals", hours: 10 },
          { week: 2, task: "Advanced Excel & Pivot Tables", focus: "Data analysis techniques", hours: 12 },
          { week: 3, task: "SQL Introduction", focus: "Database querying", hours: 15 },
          { week: 4, task: "SQL Advanced Queries", focus: "Complex data extraction", hours: 15 },
          { week: 5, task: "Python Basics", focus: "Programming fundamentals", hours: 12 },
          { week: 6, task: "Python Pandas Library", focus: "Data manipulation", hours: 15 },
          { week: 7, task: "Data Visualization", focus: "Charts and graphs", hours: 10 },
          { week: 8, task: "Power BI Fundamentals", focus: "Dashboard creation", hours: 12 },
          { week: 9, task: "Statistics Basics", focus: "Data interpretation", hours: 8 },
          { week: 10, task: "Practice Projects", focus: "Real-world applications", hours: 20 }
        ],
        description: "Data Analysts transform raw data into actionable insights for business decisions.",
        icon: "data"
      },
      {
        career_path: "UI/UX Designer",
        skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Wireframing", "Design Systems"],
        courses: [
          { title: "UI/UX Design Fundamentals", url: "https://coursera.org/uiux", platform: "Coursera", duration: "6 weeks" },
          { title: "Figma Complete Guide", url: "https://youtube.com/figma", platform: "YouTube", duration: "8 hours" },
          { title: "User Research Methods", url: "https://udemy.com/user-research", platform: "Udemy", duration: "4 weeks" },
          { title: "Design Systems", url: "https://coursera.org/design-systems", platform: "Coursera", duration: "5 weeks" }
        ],
        roadmap: [
          { week: 1, task: "Design Principles", focus: "Visual hierarchy & color theory", hours: 12 },
          { week: 2, task: "Figma Basics", focus: "Interface and tools", hours: 10 },
          { week: 3, task: "Wireframing", focus: "Low-fidelity designs", hours: 15 },
          { week: 4, task: "User Research", focus: "Understanding user needs", hours: 12 },
          { week: 5, task: "Prototyping", focus: "Interactive designs", hours: 15 },
          { week: 6, task: "High-fidelity Mockups", focus: "Detailed visual designs", hours: 18 },
          { week: 7, task: "Design Systems", focus: "Consistent components", hours: 12 },
          { week: 8, task: "Portfolio Project 1", focus: "Mobile app design", hours: 25 },
          { week: 9, task: "Portfolio Project 2", focus: "Web application design", hours: 25 },
          { week: 10, task: "Portfolio Refinement", focus: "Case studies & presentation", hours: 15 }
        ],
        description: "UI/UX Designers create intuitive and beautiful digital experiences for users.",
        icon: "design"
      }
    ];

    // Simple logic to choose career based on input
    const isDataInclined = userInput.toLowerCase().includes('data') || 
                          userInput.toLowerCase().includes('analytics') ||
                          userInput.toLowerCase().includes('numbers');
    
    return isDataInclined ? careerOptions[0] : careerOptions[1];
  };

  const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setUserInfo(prev => ({ ...prev, resumeFile: file }));
      toast({
        title: "Resume uploaded",
        description: "Your resume has been successfully uploaded for analysis."
      });
    } else {
      toast({
        title: "Invalid file",
        description: "Please upload a PDF file.",
        variant: "destructive"
      });
    }
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return;

    const newMessage = { role: 'user', content: currentMessage };
    setMessages(prev => [...prev, newMessage]);
    setCurrentMessage('');
    setIsLoading(true);

    try {
      const fullContext = `User Info: ${JSON.stringify(userInfo)}\nMessage: ${currentMessage}`;
      const result = await simulateCareerAnalysis(fullContext);
      
      setCareerResult(result);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `I've analyzed your profile and recommend the ${result.career_path} career path. Check the results panel for detailed information!` 
      }]);
      
      toast({
        title: "Analysis Complete",
        description: `Career recommendation: ${result.career_path}`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to analyze career path. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const downloadStudyPlan = () => {
    if (!careerResult) return;
    
    const plan = {
      career: careerResult.career_path,
      skills: careerResult.skills,
      courses: careerResult.courses,
      roadmap: careerResult.roadmap
    };
    
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${careerResult.career_path.replace(/\s+/g, '_')}_study_plan.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const IconComponent = careerResult ? careerIcons[careerResult.career_path] || careerIcons.default : careerIcons.default;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/20">
      <div className="container mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-career-design bg-clip-text text-transparent mb-4">
            Career Pathfinder AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover your ideal career path with AI-powered recommendations, skill mapping, and personalized learning roadmaps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - User Input */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Your Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                />
              </div>
              
              <div>
                <Label htmlFor="background">Educational Background</Label>
                <Textarea
                  id="background"
                  value={userInfo.background}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, background: e.target.value }))}
                  placeholder="e.g., Computer Science graduate, Marketing student..."
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="interests">Interests & Goals</Label>
                <Textarea
                  id="interests"
                  value={userInfo.interests}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, interests: e.target.value }))}
                  placeholder="What interests you? What are your career goals?"
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="resume">Resume Upload (PDF)</Label>
                <div className="mt-2">
                  <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        {userInfo.resumeFile ? userInfo.resumeFile.name : "Click to upload resume"}
                      </p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Chat Area */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Career Consultation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96 overflow-y-auto mb-4 p-4 border rounded-lg bg-accent/20">
                {messages.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Start by telling me about your interests or career goals!</p>
                    <p className="text-sm mt-2">Example: "I love working with data and want to become a data analyst"</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-card text-card-foreground border'
                          }`}
                        >
                          {message.content}
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-card text-card-foreground border px-4 py-2 rounded-lg">
                          Analyzing your profile...
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <Input
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  placeholder="Tell me about your career interests..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isLoading}
                />
                <Button onClick={handleSendMessage} disabled={isLoading || !currentMessage.trim()}>
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Panel */}
        {careerResult && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IconComponent className="w-6 h-6" />
                  Career Path Analysis
                </div>
                <Button onClick={downloadStudyPlan} variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download Plan
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Career Path */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Recommended Career</h3>
                  </div>
                  <div className="p-4 bg-gradient-card rounded-lg border">
                    <h4 className="text-lg font-bold text-primary">{careerResult.career_path}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{careerResult.description}</p>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Briefcase className="w-5 h-5 text-success" />
                    <h3 className="font-semibold">Required Skills</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {careerResult.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Courses */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-5 h-5 text-info" />
                    <h3 className="font-semibold">Recommended Courses</h3>
                  </div>
                  <div className="space-y-2">
                    {careerResult.courses.slice(0, 3).map((course, index) => (
                      <div key={index} className="p-2 bg-accent/50 rounded border">
                        <a 
                          href={course.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          {course.title}
                        </a>
                        <p className="text-xs text-muted-foreground">
                          {course.platform} • {course.duration}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline Preview */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-warning" />
                    <h3 className="font-semibold">Learning Timeline</h3>
                  </div>
                  <div className="space-y-2">
                    {careerResult.roadmap.slice(0, 4).map((week, index) => (
                      <div key={index} className="p-2 bg-accent/30 rounded border-l-2 border-primary">
                        <p className="text-sm font-medium">Week {week.week}</p>
                        <p className="text-xs text-muted-foreground">{week.task}</p>
                        <p className="text-xs text-muted-foreground">{week.hours}h</p>
                      </div>
                    ))}
                    {careerResult.roadmap.length > 4 && (
                      <p className="text-xs text-muted-foreground text-center">
                        +{careerResult.roadmap.length - 4} more weeks...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default CareerPathfinder;