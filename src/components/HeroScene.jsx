import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import Scene3D from './Scene3D';

class SceneBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroScene() {
  return <SceneBoundary><Canvas fallback={null} dpr={[1, 1.5]} camera={{position:[0,0,5],fov:75}}>
    <Scene3D />
    <OrbitControls enableZoom={false} enablePan={false} />
    <Environment preset="sunset" />
    <Stars radius={100} depth={50} count={2500} factor={4} saturation={0} fade />
  </Canvas></SceneBoundary>;
}
