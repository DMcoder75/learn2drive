import { useState, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, Text, Box, Plane, useTexture } from '@react-three/drei'
import { Physics, useBox, usePlane } from '@react-three/cannon'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, Play, Pause, RotateCcw, Gauge, Navigation, AlertTriangle } from 'lucide-react'
import * as THREE from 'three'

// Car component with physics
function Car({ position = [0, 1, 0] }) {
  const [ref, api] = useBox(() => ({
    mass: 1000,
    position,
    args: [2, 1, 4],
    material: { friction: 0.3, restitution: 0.1 }
  }))

  const [speed, setSpeed] = useState(0)
  const [steering, setSteering] = useState(0)

  useEffect(() => {
    const handleKeyDown = (event) => {
      switch (event.key) {
        case 'ArrowUp':
        case 'w':
          api.velocity.set(0, 0, -10)
          setSpeed(10)
          break
        case 'ArrowDown':
        case 's':
          api.velocity.set(0, 0, 5)
          setSpeed(-5)
          break
        case 'ArrowLeft':
        case 'a':
          api.angularVelocity.set(0, 2, 0)
          setSteering(-1)
          break
        case 'ArrowRight':
        case 'd':
          api.angularVelocity.set(0, -2, 0)
          setSteering(1)
          break
      }
    }

    const handleKeyUp = (event) => {
      switch (event.key) {
        case 'ArrowUp':
        case 'ArrowDown':
        case 'w':
        case 's':
          api.velocity.set(0, 0, 0)
          setSpeed(0)
          break
        case 'ArrowLeft':
        case 'ArrowRight':
        case 'a':
        case 'd':
          api.angularVelocity.set(0, 0, 0)
          setSteering(0)
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [api])

  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={[2, 1, 4]} />
      <meshStandardMaterial color="#ff6b35" />
    </mesh>
  )
}

// Road component
function Road() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    args: [100, 100]
  }))

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#333333" />
    </mesh>
  )
}

// Traffic light component
function TrafficLight({ position = [10, 3, -10] }) {
  const [currentLight, setCurrentLight] = useState('red')

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLight(prev => {
        switch (prev) {
          case 'red': return 'green'
          case 'green': return 'yellow'
          case 'yellow': return 'red'
          default: return 'red'
        }
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <group position={position}>
      {/* Traffic light pole */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 3]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      
      {/* Traffic light box */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[0.5, 1.5, 0.3]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Red light */}
      <mesh position={[0, 1.5, 0.16]}>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial 
          color={currentLight === 'red' ? '#ff0000' : '#660000'} 
          emissive={currentLight === 'red' ? '#ff0000' : '#000000'}
          emissiveIntensity={currentLight === 'red' ? 0.5 : 0}
        />
      </mesh>

      {/* Yellow light */}
      <mesh position={[0, 1, 0.16]}>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial 
          color={currentLight === 'yellow' ? '#ffff00' : '#666600'} 
          emissive={currentLight === 'yellow' ? '#ffff00' : '#000000'}
          emissiveIntensity={currentLight === 'yellow' ? 0.5 : 0}
        />
      </mesh>

      {/* Green light */}
      <mesh position={[0, 0.5, 0.16]}>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial 
          color={currentLight === 'green' ? '#00ff00' : '#006600'} 
          emissive={currentLight === 'green' ? '#00ff00' : '#000000'}
          emissiveIntensity={currentLight === 'green' ? 0.5 : 0}
        />
      </mesh>
    </group>
  )
}

// Melbourne tram component
function Tram({ position = [-15, 1, 0] }) {
  const tramRef = useRef()

  useFrame((state) => {
    if (tramRef.current) {
      tramRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 20
    }
  })

  return (
    <group ref={tramRef} position={position}>
      <mesh castShadow>
        <boxGeometry args={[3, 3, 15]} />
        <meshStandardMaterial color="#4a9eff" />
      </mesh>
      {/* Tram pantograph */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
    </group>
  )
}

// Buildings for Melbourne CBD feel
function Buildings() {
  const buildings = [
    { position: [20, 5, -20], size: [4, 10, 4], color: '#8B4513' },
    { position: [-20, 4, -15], size: [3, 8, 3], color: '#696969' },
    { position: [25, 6, 10], size: [5, 12, 5], color: '#4682B4' },
    { position: [-25, 3, 15], size: [3, 6, 3], color: '#CD853F' },
    { position: [15, 8, 25], size: [6, 16, 6], color: '#2F4F4F' },
  ]

  return (
    <group>
      {buildings.map((building, index) => (
        <mesh key={index} position={building.position} castShadow>
          <boxGeometry args={building.size} />
          <meshStandardMaterial color={building.color} />
        </mesh>
      ))}
    </group>
  )
}

function DrivingSimulator({ onBack }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [scenario, setScenario] = useState('basic')
  const [feedback, setFeedback] = useState('')

  const scenarios = [
    { id: 'basic', name: 'Basic Driving', description: 'Learn basic controls and navigation' },
    { id: 'hookTurn', name: 'Hook Turn', description: 'Practice Melbourne CBD hook turns' },
    { id: 'tram', name: 'Tram Interaction', description: 'Share roads safely with trams' },
    { id: 'roundabout', name: 'Roundabout', description: 'Navigate multi-lane roundabouts' }
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack} className="text-white hover:bg-gray-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <h1 className="text-2xl font-bold text-white">3D Driving Simulator</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-500/20 text-green-300">
                {scenarios.find(s => s.id === scenario)?.name}
              </Badge>
              <Button
                onClick={() => setIsPlaying(!isPlaying)}
                className={isPlaying ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}
              >
                {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                {isPlaying ? 'Pause' : 'Start'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <div className="w-80 bg-gray-800 border-r border-gray-700 p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Scenario Selection */}
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white">Scenarios</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {scenarios.map((s) => (
                  <Button
                    key={s.id}
                    variant={scenario === s.id ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => setScenario(s.id)}
                  >
                    {s.name}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Controls */}
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Navigation className="h-5 w-5 mr-2" />
                  Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 space-y-2">
                <div>↑ / W - Accelerate</div>
                <div>↓ / S - Brake/Reverse</div>
                <div>← / A - Turn Left</div>
                <div>→ / D - Turn Right</div>
              </CardContent>
            </Card>

            {/* Speedometer */}
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Gauge className="h-5 w-5 mr-2" />
                  Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <div className="space-y-2">
                  <div>Speed: 0 km/h</div>
                  <div>Gear: P</div>
                  <div>Turn Signal: Off</div>
                </div>
              </CardContent>
            </Card>

            {/* Feedback */}
            {feedback && (
              <Card className="bg-yellow-900/50 border-yellow-600">
                <CardHeader>
                  <CardTitle className="text-yellow-300 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-yellow-200">
                  {feedback}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* 3D Scene */}
        <div className="flex-1 relative">
          <Canvas
            shadows
            camera={{ position: [0, 10, 15], fov: 60 }}
            className="bg-gradient-to-b from-blue-400 to-blue-600"
          >
            <ambientLight intensity={0.4} />
            <directionalLight
              position={[10, 10, 5]}
              intensity={1}
              castShadow
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
            />
            
            <Physics gravity={[0, -9.82, 0]}>
              <Road />
              <Car />
              <TrafficLight />
              <Tram />
            </Physics>
            
            <Buildings />
            
            <Environment preset="city" />
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              maxPolarAngle={Math.PI / 2}
            />
          </Canvas>

          {/* Overlay Instructions */}
          <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white p-4 rounded-lg">
            <h3 className="font-bold mb-2">Melbourne CBD Driving</h3>
            <p className="text-sm">Use arrow keys or WASD to control your vehicle</p>
            <p className="text-sm">Watch for trams and traffic lights</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DrivingSimulator

