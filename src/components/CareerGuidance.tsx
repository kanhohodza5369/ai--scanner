import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Brain, Target, BookOpen, TrendingUp, CheckCircle, Clock, Star } from "lucide-react";

interface CareerGoal {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  deadline: string;
  progress: number;
  status: 'not_started' | 'in_progress' | 'completed';
  milestones: Milestone[];
}

interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  due_date: string;
}

// Removed learning path interfaces as they're no longer needed

const CareerGuidance = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [goals, setGoals] = useState<CareerGoal[]>([]);
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "",
    priority: "medium" as const,
    deadline: ""
  });
  const [userProfile, setUserProfile] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadUserData();
    loadGoals();
    loadLearningPaths();
  }, []);

  const loadUserData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      // Load user's latest scan data for personalization
      const { data: scans } = await supabase
        .from('scan_records')
        .select('analysis')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1);

      if (scans && scans.length > 0) {
        setUserProfile(scans[0].analysis);
      }
    }
  };

  const loadGoals = async () => {
    // In a real app, this would load from database
    const mockGoals: CareerGoal[] = [
      {
        id: "1",
        title: "Master Machine Learning",
        description: "Complete comprehensive ML course and build portfolio projects",
        category: "Technical Skills",
        priority: "high",
        deadline: "2025-06-30",
        progress: 65,
        status: "in_progress",
        milestones: [
          { id: "1", title: "Complete Python fundamentals", completed: true, due_date: "2024-12-01" },
          { id: "2", title: "Learn scikit-learn", completed: true, due_date: "2025-01-15" },
          { id: "3", title: "Build ML portfolio project", completed: false, due_date: "2025-03-01" },
          { id: "4", title: "Get ML certification", completed: false, due_date: "2025-06-30" }
        ]
      },
      {
        id: "2",
        title: "Network in Tech Industry",
        description: "Attend 5 tech conferences and connect with 20 industry professionals",
        category: "Networking",
        priority: "medium",
        deadline: "2025-12-31",
        progress: 30,
        status: "in_progress",
        milestones: [
          { id: "5", title: "Join LinkedIn tech groups", completed: true, due_date: "2024-11-01" },
          { id: "6", title: "Attend first conference", completed: false, due_date: "2025-02-15" }
        ]
      }
    ];
    setGoals(mockGoals);
  };

  const loadLearningPaths = async () => {
    // Learning paths removed - keeping function for consistency
  };

  const createGoal = () => {
    if (!newGoal.title || !newGoal.description || !newGoal.deadline) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const goal: CareerGoal = {
      id: Date.now().toString(),
      ...newGoal,
      progress: 0,
      status: "not_started",
      milestones: []
    };

    setGoals([...goals, goal]);
    setNewGoal({
      title: "",
      description: "",
      category: "",
      priority: "medium",
      deadline: ""
    });

    toast({
      title: "Goal Created",
      description: "Your career goal has been added successfully"
    });
  };

  const updateGoalProgress = (goalId: string, progress: number) => {
    setGoals(goals.map(goal =>
      goal.id === goalId ? { ...goal, progress } : goal
    ));
  };

  const getPersonalizedRecommendations = () => {
    if (!userProfile) return [];

    // AI-powered recommendations based on user profile
    const recommendations = [];

    if (userProfile.personality?.toLowerCase().includes('analytical')) {
      recommendations.push({
        title: "Data Science Career Path",
        reason: "Based on your analytical personality traits",
        match: 92
      });
    }

    if (userProfile.occupation?.toLowerCase().includes('creative')) {
      recommendations.push({
        title: "UX/UI Design with AI",
        reason: "Leveraging your creative background with modern tools",
        match: 88
      });
    }

    return recommendations;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">AI Career Intelligence Hub</h1>
        <p className="text-muted-foreground">
          Advanced machine learning models guide your career development with personalized insights
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="learning">Learning</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Target className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold">Active Goals</h3>
              </div>
              <div className="text-2xl font-bold">{goals.filter(g => g.status === 'in_progress').length}</div>
              <p className="text-sm text-muted-foreground">In progress</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="w-5 h-5 text-green-500" />
                <h3 className="font-semibold">Career Development</h3>
              </div>
              <div className="text-2xl font-bold">
                {goals.filter(g => g.status === 'completed').length}
              </div>
              <p className="text-sm text-muted-foreground">Goals achieved</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold">Career Match</h3>
              </div>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-sm text-muted-foreground">AI confidence score</p>
            </Card>
          </div>

          {userProfile && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Personalized Recommendations</h3>
              <div className="space-y-4">
                {getPersonalizedRecommendations().map((rec, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg">
                    <div>
                      <h4 className="font-semibold">{rec.title}</h4>
                      <p className="text-sm text-muted-foreground">{rec.reason}</p>
                    </div>
                    <Badge variant="secondary">{rec.match}% match</Badge>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Create New Goal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="goal-title">Goal Title</Label>
                <Input
                  id="goal-title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                  placeholder="e.g., Master Machine Learning"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-category">Category</Label>
                <Select value={newGoal.category} onValueChange={(value) => setNewGoal({...newGoal, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technical Skills">Technical Skills</SelectItem>
                    <SelectItem value="Networking">Networking</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Projects">Projects</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="goal-description">Description</Label>
                <Textarea
                  id="goal-description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                  placeholder="Describe your goal in detail..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-priority">Priority</Label>
                <Select value={newGoal.priority} onValueChange={(value: any) => setNewGoal({...newGoal, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-deadline">Deadline</Label>
                <Input
                  id="goal-deadline"
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
                />
              </div>
            </div>
            <Button onClick={createGoal} className="mt-4">Create Goal</Button>
          </Card>

          <div className="space-y-4">
            {goals.map((goal) => (
              <Card key={goal.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-lg">{goal.title}</h4>
                    <p className="text-muted-foreground">{goal.description}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge variant={goal.priority === 'high' ? 'destructive' : goal.priority === 'medium' ? 'default' : 'secondary'}>
                        {goal.priority}
                      </Badge>
                      <Badge variant="outline">{goal.category}</Badge>
                      <span className="text-sm text-muted-foreground flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {new Date(goal.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{goal.progress}%</div>
                    <div className={`text-sm ${goal.status === 'completed' ? 'text-green-600' : goal.status === 'in_progress' ? 'text-blue-600' : 'text-gray-600'}`}>
                      {goal.status.replace('_', ' ')}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                <div className="mt-4">
                  <h5 className="font-semibold mb-2">Milestones</h5>
                  <div className="space-y-2">
                    {goal.milestones.map((milestone) => (
                      <div key={milestone.id} className="flex items-center space-x-2">
                        <CheckCircle className={`w-4 h-4 ${milestone.completed ? 'text-green-500' : 'text-gray-300'}`} />
                        <span className={`text-sm ${milestone.completed ? 'line-through text-muted-foreground' : ''}`}>
                          {milestone.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="learning" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Career Development Resources</h3>
            <p className="text-muted-foreground mb-6">
              Access curated resources and tools to accelerate your career growth using AI-powered recommendations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">📈 Career Advancement</h4>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <h5 className="font-medium">Leadership Skills</h5>
                    <p className="text-sm text-muted-foreground">Communication, team management, strategic thinking</p>
                    <div className="mt-2">
                      <Progress value={75} className="h-2" />
                      <span className="text-xs text-muted-foreground">75% complete</span>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <h5 className="font-medium">Industry Networking</h5>
                    <p className="text-sm text-muted-foreground">LinkedIn optimization, conference attendance, mentorship</p>
                    <div className="mt-2">
                      <Progress value={60} className="h-2" />
                      <span className="text-xs text-muted-foreground">60% complete</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg">🎯 Skill Development</h4>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <h5 className="font-medium">Technical Proficiency</h5>
                    <p className="text-sm text-muted-foreground">Domain expertise, certifications, continuous learning</p>
                    <div className="mt-2">
                      <Progress value={85} className="h-2" />
                      <span className="text-xs text-muted-foreground">85% complete</span>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <h5 className="font-medium">Soft Skills</h5>
                    <p className="text-sm text-muted-foreground">Emotional intelligence, adaptability, problem-solving</p>
                    <div className="mt-2">
                      <Progress value={70} className="h-2" />
                      <span className="text-xs text-muted-foreground">70% complete</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg">
              <h4 className="font-semibold mb-2">AI-Recommended Next Steps</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-xs">1</span>
                  </div>
                  <span className="text-sm">Complete leadership communication workshop</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-xs">2</span>
                  </div>
                  <span className="text-sm">Attend industry networking event this month</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-xs">3</span>
                  </div>
                  <span className="text-sm">Pursue advanced certification in your field</span>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Brain className="w-6 h-6 text-purple-500" />
              <h3 className="text-xl font-semibold">AI Career Analysis</h3>
            </div>

            {userProfile ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Personality Analysis</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Analytical Thinking</span>
                        <span className="text-sm font-semibold">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />

                      <div className="flex justify-between">
                        <span className="text-sm">Creativity</span>
                        <span className="text-sm font-semibold">72%</span>
                      </div>
                      <Progress value={72} className="h-2" />

                      <div className="flex justify-between">
                        <span className="text-sm">Leadership</span>
                        <span className="text-sm font-semibold">68%</span>
                      </div>
                      <Progress value={68} className="h-2" />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Career Predictions</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Star className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-semibold text-green-800">High Potential</span>
                        </div>
                        <p className="text-xs text-green-700 mt-1">Data Science & AI roles</p>
                      </div>

                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-semibold text-blue-800">Growth Trajectory</span>
                        </div>
                        <p className="text-xs text-blue-700 mt-1">Senior roles in 3-5 years</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold mb-3">Recommended Next Steps</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-600 font-bold text-xs">1</span>
                      </div>
                      <div>
                        <p className="text-sm">Complete leadership communication training</p>
                        <p className="text-xs text-muted-foreground">Improve presentation and team collaboration skills</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-600 font-bold text-xs">2</span>
                      </div>
                      <div>
                        <p className="text-sm">Build professional network in your industry</p>
                        <p className="text-xs text-muted-foreground">Attend conferences and join professional groups</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-purple-600 font-bold text-xs">3</span>
                      </div>
                      <div>
                        <p className="text-sm">Pursue advanced certification in your field</p>
                        <p className="text-xs text-muted-foreground">Enhance credentials and marketability</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="font-semibold mb-2">No Analysis Available</h4>
                <p className="text-muted-foreground mb-4">
                  Get personalized AI career insights by scanning your image first
                </p>
                <Button onClick={() => window.location.hash = '#scan'}>
                  Start Analysis
                </Button>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CareerGuidance;