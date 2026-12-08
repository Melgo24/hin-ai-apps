export type PerspectiveType = '1pt' | '2pt' | '3pt';

export type ToolMode = 'find-vp' | 'rays' | 'box' | 'pan';

export type VPId = 'vp1' | 'vp2' | 'vp3';

export interface Point {
  x: number;
  y: number;
}

export interface VanishingPoint {
  id: VPId;
  label: string;
  shortLabel: string;
  color: string;
  x: number;
  y: number;
  visible: boolean;
  showGrid: boolean;
  gridDensity: number; // degrees between rays: 6, 10, 15, 20
  lockToHorizon: boolean;
}

export interface GuideSegment {
  id: string;
  vpId: VPId;
  p1: Point;
  p2: Point;
  auto?: boolean;
}

export interface CustomRay {
  id: string;
  vpId: VPId;
  through: Point;
}

export interface HorizonState {
  y: number; // Y at image center X
  angleDeg: number; // tilt in degrees, 0 = strictly horizontal
  visible: boolean;
  lockedHorizontal: boolean;
  lockedPosition: boolean;
}

export interface PerspectiveBoxState {
  visible: boolean;
  x: number; // anchor center/front X in image coordinates
  y: number; // anchor center/front Y in image coordinates
  height: number; // front edge height in image coordinates
  width1pt: number; // front width in 1pt mode
  leftRatio: number; // 0.12 .. 0.65 (distance toward VP1)
  rightRatio: number; // 0.12 .. 0.65 (distance toward VP2)
  depthRatio: number; // 0.12 .. 0.65 (1pt depth toward VP1)
  tutorialStep: number; // 0 = show complete box, 1..5 = step-by-step drawing walkthrough
  showConstruction: boolean; // show extended construction lines back to VPs
}

export interface ViewportTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
}

export interface ImageSource {
  id: string;
  name: string;
  width: number;
  height: number;
  element: HTMLImageElement | HTMLCanvasElement;
  isBlankPaper?: boolean;
}

export interface AutoDetectResult {
  perspectiveType: PerspectiveType;
  vp1: Point;
  vp2?: Point;
  horizonY: number;
  horizonAngleDeg: number;
  segments: GuideSegment[];
  summary: string;
}

export type VerificationLevel = 'empty' | 'need-second' | 'unverified' | 'good' | 'fair' | 'poor';

export interface VPVerificationResult {
  vpId: VPId;
  level: VerificationLevel;
  badgeText: string;
  headline: string;
  advice: string;
  segmentCount: number;
  maxAngularErrorDeg: number; // max angle error among segments to solved VP
  meanAngularErrorDeg: number;
  angleSpreadDeg: number; // angle spread between furthest segments
  errorRadiusPx: number; // visual uncertainty circle around VP in image px
  shortSegmentIds: string[]; // segments too short to be reliable
  outlierSegmentId: string | null; // worst-fitting segment when >= 3 segments
  outlierErrorDeg: number;
  hasCollinearWarning: boolean;
}
