import React from 'react'
import { useGLTF } from '@react-three/drei'

export function Taxi(props) {
  const { nodes, materials } = useGLTF('/models/taxi.glb')
  return (
    <group {...props} dispose={null} scale={0.05}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <mesh geometry={nodes.Object_2.geometry} material={materials.wire_006134006} />
        <mesh geometry={nodes.Object_3.geometry} material={materials.wire_027177027} />
        <mesh geometry={nodes.Object_4.geometry} material={materials.wire_087224198} />
      </group>
    </group>
  )
}

useGLTF.preload('/taxi.glb')
