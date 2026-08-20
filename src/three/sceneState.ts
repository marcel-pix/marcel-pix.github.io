export type SceneSection = 'hero' | 'about' | 'capabilities' | 'content'

/**
 * Mutable module-level state shared between CameraRig and PortfolioScene.
 * Written by IntersectionObserver in App.tsx.
 * Read each animation frame via useFrame — no React reactivity needed.
 */
export const sceneState = {
  activeSection: 'hero' as SceneSection,
}
