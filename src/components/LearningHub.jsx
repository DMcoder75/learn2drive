import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { ArrowLeft, BookOpen, CheckCircle, PlayCircle, FileText, Award, Clock } from 'lucide-react'

function LearningHub({ onBack }) {
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [completedLessons, setCompletedLessons] = useState(new Set([1, 2, 3, 6]))

  const lessons = [
    {
      id: 1,
      title: "Basic Road Rules",
      description: "Learn fundamental driving rules in Victoria",
      duration: "15 min",
      difficulty: "Beginner",
      topics: ["Speed limits", "Right of way", "Traffic signals", "Lane usage"],
      completed: true
    },
    {
      id: 2,
      title: "Melbourne Hook Turns",
      description: "Master the unique hook turn system in Melbourne CBD",
      duration: "20 min",
      difficulty: "Intermediate",
      topics: ["Hook turn intersections", "Tram interactions", "Timing", "Safety"],
      completed: true
    },
    {
      id: 3,
      title: "Sharing Roads with Trams",
      description: "Learn to safely navigate around Melbourne's tram network",
      duration: "18 min",
      difficulty: "Intermediate",
      topics: ["Tram stops", "Overtaking rules", "Safety zones", "Passenger safety"],
      completed: true
    },
    {
      id: 4,
      title: "Roundabout Navigation",
      description: "Navigate single and multi-lane roundabouts confidently",
      duration: "25 min",
      difficulty: "Intermediate",
      topics: ["Entry rules", "Lane selection", "Signaling", "Exit procedures"],
      completed: false
    },
    {
      id: 5,
      title: "Parking Regulations",
      description: "Understand Melbourne's parking rules and restrictions",
      duration: "22 min",
      difficulty: "Beginner",
      topics: ["Parallel parking", "Angle parking", "Time limits", "Permit zones"],
      completed: false
    },
    {
      id: 6,
      title: "School Zones & Speed Limits",
      description: "Navigate safely through school zones and variable speed areas",
      duration: "12 min",
      difficulty: "Beginner",
      topics: ["School zone times", "Speed cameras", "Pedestrian safety", "Fines"],
      completed: true
    },
    {
      id: 7,
      title: "Toll Roads & Freeways",
      description: "Use CityLink and EastLink toll systems effectively",
      duration: "16 min",
      difficulty: "Advanced",
      topics: ["Toll payment", "Lane discipline", "Merging", "Exit procedures"],
      completed: false
    },
    {
      id: 8,
      title: "Emergency Situations",
      description: "Handle breakdowns, accidents, and emergency vehicles",
      duration: "30 min",
      difficulty: "Advanced",
      topics: ["Breakdown procedures", "Emergency lanes", "First aid", "Reporting"],
      completed: false
    }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-300'
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-300'
      case 'Advanced': return 'bg-red-500/20 text-red-300'
      default: return 'bg-gray-500/20 text-gray-300'
    }
  }

  const completionPercentage = (completedLessons.size / lessons.length) * 100

  if (selectedLesson) {
    const lesson = lessons.find(l => l.id === selectedLesson)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
        <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={() => setSelectedLesson(null)} className="text-white hover:bg-white/10">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Lessons
                </Button>
                <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
              </div>
              <Badge className={getDifficultyColor(lesson.difficulty)}>
                {lesson.difficulty}
              </Badge>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white text-2xl">{lesson.title}</CardTitle>
                    <CardDescription className="text-blue-100 text-lg mt-2">
                      {lesson.description}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-blue-100 mb-2">
                      <Clock className="h-4 w-4 mr-1" />
                      {lesson.duration}
                    </div>
                    {lesson.completed && (
                      <Badge className="bg-green-500/20 text-green-300">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Lesson Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Lesson Content</CardTitle>
                  </CardHeader>
                  <CardContent className="text-blue-100 space-y-4">
                    {lesson.id === 2 && (
                      <>
                        <h3 className="text-lg font-semibold text-white">What is a Hook Turn?</h3>
                        <p>A hook turn is a unique traffic maneuver used in Melbourne's CBD to turn right at intersections where trams operate. Instead of turning right from the right lane, you must:</p>
                        <ol className="list-decimal list-inside space-y-2 ml-4">
                          <li>Move to the left lane when approaching the intersection</li>
                          <li>Proceed straight into the intersection and position your car on the far left</li>
                          <li>Wait for the traffic lights on the road you want to enter to turn green</li>
                          <li>Complete your right turn</li>
                        </ol>
                        
                        <h3 className="text-lg font-semibold text-white mt-6">When to Use Hook Turns</h3>
                        <p>Hook turns are required at intersections marked with "RIGHT TURN FROM LEFT LANE ONLY" signs. These are typically found in Melbourne's CBD where trams operate.</p>
                        
                        <h3 className="text-lg font-semibold text-white mt-6">Safety Tips</h3>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          <li>Always check for hook turn signs before approaching an intersection</li>
                          <li>Be patient and wait for the correct signal</li>
                          <li>Watch for pedestrians crossing</li>
                          <li>Don't block tram tracks while waiting</li>
                        </ul>
                      </>
                    )}
                    
                    {lesson.id === 3 && (
                      <>
                        <h3 className="text-lg font-semibold text-white">Tram Safety Rules</h3>
                        <p>Melbourne's extensive tram network requires special attention from drivers. Here are the key rules:</p>
                        
                        <h4 className="font-semibold text-white mt-4">Tram Stops</h4>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          <li>You must stop behind a tram when it stops to pick up or drop off passengers</li>
                          <li>Wait until passengers have finished boarding/alighting</li>
                          <li>Only proceed when it's safe and the tram doors have closed</li>
                        </ul>
                        
                        <h4 className="font-semibold text-white mt-4">Overtaking Trams</h4>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          <li>You can overtake a moving tram on the left if there's enough space</li>
                          <li>Never overtake a tram on the right</li>
                          <li>Don't overtake at tram stops or when passengers are boarding</li>
                        </ul>
                      </>
                    )}
                    
                    {lesson.id !== 2 && lesson.id !== 3 && (
                      <div>
                        <p>This lesson covers essential topics for safe driving in Melbourne and Victoria.</p>
                        <div className="mt-6 p-4 bg-blue-500/20 rounded-lg">
                          <h4 className="font-semibold text-white mb-2">Interactive Content Coming Soon</h4>
                          <p>This lesson will include interactive scenarios, videos, and practice questions to help you master these concepts.</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Topics Covered</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {lesson.topics.map((topic, index) => (
                        <li key={index} className="flex items-center text-blue-100">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Start Interactive Practice
                    </Button>
                    <Button variant="outline" className="w-full border-white/30 text-white hover:bg-white/10">
                      <FileText className="h-4 w-4 mr-2" />
                      Take Quiz
                    </Button>
                    {!lesson.completed && (
                      <Button 
                        variant="outline" 
                        className="w-full border-green-500/50 text-green-300 hover:bg-green-500/10"
                        onClick={() => setCompletedLessons(prev => new Set([...prev, lesson.id]))}
                      >
                        <Award className="h-4 w-4 mr-2" />
                        Mark as Complete
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack} className="text-white hover:bg-white/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <h1 className="text-2xl font-bold text-white">Learning Hub</h1>
            </div>
            <Badge className="bg-green-500/20 text-green-300">
              {completedLessons.size}/{lessons.length} Completed
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Progress Overview */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Your Learning Progress</CardTitle>
            <CardDescription className="text-blue-100">
              Complete all lessons to become a confident Melbourne driver
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">Overall Progress</span>
              <span className="text-white font-semibold">{Math.round(completionPercentage)}%</span>
            </div>
            <Progress value={completionPercentage} className="mb-4" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-400">{completedLessons.size}</div>
                <div className="text-blue-100 text-sm">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">{lessons.length - completedLessons.size}</div>
                <div className="text-blue-100 text-sm">Remaining</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">{lessons.length}</div>
                <div className="text-blue-100 text-sm">Total</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <Card 
              key={lesson.id}
              className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all cursor-pointer"
              onClick={() => setSelectedLesson(lesson.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-white text-lg mb-2">{lesson.title}</CardTitle>
                    <CardDescription className="text-blue-100">
                      {lesson.description}
                    </CardDescription>
                  </div>
                  {lesson.completed && (
                    <CheckCircle className="h-6 w-6 text-green-400 ml-2 flex-shrink-0" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <Badge className={getDifficultyColor(lesson.difficulty)}>
                    {lesson.difficulty}
                  </Badge>
                  <div className="flex items-center text-blue-100 text-sm">
                    <Clock className="h-3 w-3 mr-1" />
                    {lesson.duration}
                  </div>
                </div>
                <div className="space-y-2">
                  {lesson.topics.slice(0, 3).map((topic, index) => (
                    <div key={index} className="text-blue-100 text-sm">
                      • {topic}
                    </div>
                  ))}
                  {lesson.topics.length > 3 && (
                    <div className="text-blue-300 text-sm">
                      +{lesson.topics.length - 3} more topics
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LearningHub

