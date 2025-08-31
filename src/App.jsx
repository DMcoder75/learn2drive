import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Car, BookOpen, Trophy, Play, Settings, Map, Users, Clock } from 'lucide-react'
import DrivingSimulator from './components/DrivingSimulator'
import LearningHub from './components/LearningHub'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [userProgress, setUserProgress] = useState({
    lessonsCompleted: 12,
    totalLessons: 25,
    simulationHours: 8.5,
    testsPassed: 6
  })

  const renderCurrentView = () => {
    switch (currentView) {
      case 'simulator':
        return <DrivingSimulator onBack={() => setCurrentView('home')} />
      case 'learning':
        return <LearningHub onBack={() => setCurrentView('home')} />
      default:
        return renderHomePage()
    }
  }

  const renderHomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Car className="h-8 w-8 text-orange-400" />
              <h1 className="text-2xl font-bold text-white">Melbourne Driving Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-500/20 text-green-300">
                Level 3 Learner
              </Badge>
              <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">
            Master Melbourne's Roads
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Learn Victoria's road rules through immersive 3D simulation and interactive lessons. 
            Experience real Melbourne driving scenarios safely.
          </p>
          <div className="flex justify-center space-x-4">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3"
              onClick={() => setCurrentView('simulator')}
            >
              <Play className="h-5 w-5 mr-2" />
              Start Driving Simulation
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 px-8 py-3"
              onClick={() => setCurrentView('learning')}
            >
              <BookOpen className="h-5 w-5 mr-2" />
              Learn Road Rules
            </Button>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Lessons Completed</p>
                  <p className="text-2xl font-bold text-white">{userProgress.lessonsCompleted}/{userProgress.totalLessons}</p>
                </div>
                <BookOpen className="h-8 w-8 text-green-400" />
              </div>
              <Progress value={(userProgress.lessonsCompleted / userProgress.totalLessons) * 100} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Simulation Hours</p>
                  <p className="text-2xl font-bold text-white">{userProgress.simulationHours}h</p>
                </div>
                <Clock className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Tests Passed</p>
                  <p className="text-2xl font-bold text-white">{userProgress.testsPassed}</p>
                </div>
                <Trophy className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Skill Level</p>
                  <p className="text-2xl font-bold text-white">Intermediate</p>
                </div>
                <Users className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all cursor-pointer"
                onClick={() => setCurrentView('simulator')}>
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <Car className="h-6 w-6 mr-2 text-orange-400" />
                3D Driving Simulator
              </CardTitle>
              <CardDescription className="text-blue-100">
                Experience realistic Melbourne driving scenarios with advanced 3D graphics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-blue-100 space-y-2">
                <li>• Hook turns at CBD intersections</li>
                <li>• Tram interactions and sharing roads</li>
                <li>• Roundabout navigation</li>
                <li>• Weather and traffic conditions</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all cursor-pointer"
                onClick={() => setCurrentView('learning')}>
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <BookOpen className="h-6 w-6 mr-2 text-green-400" />
                Interactive Learning
              </CardTitle>
              <CardDescription className="text-blue-100">
                Master Victoria's road rules through engaging lessons and quizzes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-blue-100 space-y-2">
                <li>• Victoria road rules explained</li>
                <li>• Interactive scenarios</li>
                <li>• Progress tracking</li>
                <li>• Practice tests</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
                <Map className="h-6 w-6 mr-2 text-blue-400" />
                Melbourne Scenarios
              </CardTitle>
              <CardDescription className="text-blue-100">
                Practice in realistic Melbourne locations and traffic situations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-blue-100 space-y-2">
                <li>• Flinders Street Station area</li>
                <li>• CBD hook turn intersections</li>
                <li>• Suburban roundabouts</li>
                <li>• School zones and parking</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  return (
    <div className="App">
      {renderCurrentView()}
    </div>
  )
}

export default App

