declare module 'motion-dom' {
  export interface MotionNodeOptions {
    initial?: any;
    animate?: any;
    exit?: any;
    transition?: any;
    variants?: any;
    whileHover?: any;
    whileTap?: any;
    whileFocus?: any;
    whileInView?: any;
    viewport?: any;
    onAnimationComplete?: any;
    onAnimationStart?: any;
    layout?: any;
    layoutId?: any;
    style?: any;
    children?: any;
    [key: string]: any;
  }
  export type VisualElement = any;
  export type Feature = any;
  export type DOMKeyframesDefinition = any;
  export type AnimationPlaybackControls = any;
  export type AnimationPlaybackOptions = any;
  export type AnimationPlaybackControlsWithThen = any;
  export type ValueAnimationTransition = any;
  export type AnimationScope = any;
  export type AnimationOptions = any;
  export type ElementOrSelector = any;
  export type KeyframeResolver = any;
  export type AnyResolvedKeyframe = any;
  export type OnKeyframesResolved = any;
  export type UnresolvedValueKeyframe = any;
  export type MotionValue = any;
  export type TransformProperties = any;
  export type SVGPathProperties = any;
  export type Transition = any;
  export type PresenceContextProps = any;
  export type ResolvedValues = any;
}
