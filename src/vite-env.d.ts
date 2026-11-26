/// <reference types="vite/client" />
/// <reference types="react" />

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
    whileDrag?: any;
    whileInView?: any;
    layout?: any;
    layoutId?: any;
    viewport?: any;
    onAnimationStart?: any;
    onAnimationComplete?: any;
    onUpdate?: any;
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements extends React.JSX.IntrinsicElements {}
  }
}
