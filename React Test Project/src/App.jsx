import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Taxi } from "./components/Taxi"


const App = () => {
    return (
        <div className='w-full h-screen bg-gray-900'>
            <Canvas camera={{position:[0,0,15], fov:50}}>
                <ambientLight intensity={10} />
                <directionalLight position={[2,2,2]} intensity={1}/>

                <spotLight
                position={[7,5,10]}
                color={'white'}
                intensity={100}
                />

                <OrbitControls 
                enablePan={false}
                autoRotate
                autoRotateSpeed={2}
                enableZoom={false}
                />
                <group
                position={[0,0,0]}
                scale={1.5}
                
                >
                    <Taxi/>
                </group>
            </Canvas>
        </div>
    )
}

export default App
