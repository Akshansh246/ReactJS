import React from 'react'
import { useGLTF } from '@react-three/drei'

export function World(props) {
  const { nodes, materials } = useGLTF('models/earth.glb')
  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.Sphere_Material002_0.geometry} material={materials['Material.002']} rotation={[-Math.PI / 2, 0, 0]} scale={100} />
    </group>
  )
}

useGLTF.preload('/earth.glb')
