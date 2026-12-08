import React from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Lock,
  Trash2,
  X,
} from 'lucide-react';
import {
  HorizonState,
  PerspectiveBoxState,
  PerspectiveType,
  ToolMode,
  VanishingPoint,
  VPId,
  VPVerificationResult,
} from '../types/perspective';
import { getHorizonYAtX } from '../utils/geometry';

interface LearningCoachProps {
  visible: boolean;
  onDismiss: () => void;
  toolMode: ToolMode;
  perspectiveType: PerspectiveType;
  activeVP: VPId;
  vps: Record<VPId, VanishingPoint>;
  horizon: HorizonState;
  verification: VPVerificationResult;
  box: PerspectiveBoxState;
  imageWidth: number;
  statusBanner: string | null;
  onClearStatusBanner: () => void;
  onChangeTutorialStep: (step: number) => void;
  onDeleteSegment: (segId: string) => void;
  onLockHorizon: () => void;
}

const TUTORIAL_STEPS_2PT = [
  '',
  '步驟 ① 定視平線與消失點：黃色虛線就係你眼睛高度，所有水平物件嘅左右消失點（VP1 紅、VP2 藍）都會落喺呢條線上。',
  '步驟 ② 畫前邊垂直線：先畫一條最接近你嘅立體前角線（發光白線），決定物件高度。',
  '步驟 ③ 上下端點連去消失點：將前角線嘅頂同底，分別向 VP1（紅）同 VP2（藍）拉出延伸線，決定左右面嘅傾斜方向。',
  '步驟 ④ 截出左右闊度：喺左、右兩側各畫一條垂直線，切出你想畫嘅左面同右面闊度。',
  '步驟 ⑤ 交叉連去對面消失點：將左角連去右邊 VP2、右角連去左邊 VP1，兩線交點就自然畫出準確嘅頂面／底面！',
];

const TUTORIAL_STEPS_1PT = [
  '',
  '步驟 ① 定視平線與主消失點：黃色虛線係眼睛高度，紅色 VP1 係畫面視線收束嘅唯一中心點。',
  '步驟 ② 畫正面四方形：一點透視入面，面向你嘅正面唔會變形，先畫一個平正嘅長方形。',
  '步驟 ③ 四個角連去 VP1：由正面 4 個角向紅色 VP1 拉出延伸線，決定物體向遠處伸展嘅方向。',
  '步驟 ④ 截出深度畫背面：沿延伸線向入推，畫出一個細啲嘅平行四方形，決定立體厚度。',
  '步驟 ⑤ 補齊立體面：試下拖拉呢個方塊去水平線上（見底面）、下（見頂面）同左右，感受透視變化！',
];

export const LearningCoach: React.FC<LearningCoachProps> = ({
  visible,
  onDismiss,
  toolMode,
  perspectiveType,
  activeVP,
  vps,
  horizon,
  verification,
  box,
  imageWidth,
  statusBanner,
  onClearStatusBanner,
  onChangeTutorialStep,
  onDeleteSegment,
  onLockHorizon,
}) => {
  if (!visible && !statusBanner) return null;

  if (statusBanner) {
    return (
      <div className="coach-banner coach-highlight">
        <Lightbulb size={16} className="coach-icon" />
        <div className="coach-text">{statusBanner}</div>
        <button
          type="button"
          className="coach-close"
          onClick={onClearStatusBanner}
          aria-label="關閉提示"
        >
          <X size={15} />
        </button>
      </div>
    );
  }

  // Dedicated Beginner-Friendly Vanishing Point Verifier Card in find-vp mode!
  if (toolMode === 'find-vp') {
    const levelClass = `coach-verify-${verification.level}`;
    const showDeleteOutlier =
      verification.outlierSegmentId !== null &&
      (verification.level === 'poor' || verification.level === 'fair');
    const showLockHorizonBtn = verification.level === 'good' && !horizon.lockedPosition;

    return (
      <div className={`coach-banner ${levelClass}`}>
        <div className="coach-body">
          <div className="verify-top-row">
            <span className={`verify-pill pill-${verification.level}`}>
              {verification.badgeText}
            </span>
            <span className="verify-headline">{verification.headline}</span>
          </div>
          <div className="coach-text verify-advice">{verification.advice}</div>

          {(showDeleteOutlier || showLockHorizonBtn) && (
            <div className="coach-actions">
              {showDeleteOutlier && verification.outlierSegmentId && (
                <button
                  type="button"
                  className="mini-action-btn danger"
                  onClick={() => onDeleteSegment(verification.outlierSegmentId!)}
                >
                  <Trash2 size={13} /> 一鍵刪走最唔夾嗰條線
                </button>
              )}
              {showLockHorizonBtn && (
                <button
                  type="button"
                  className="mini-action-btn success"
                  onClick={onLockHorizon}
                >
                  <Lock size={13} /> 固定而家條水平線
                </button>
              )}
              {verification.level === 'good' && horizon.lockedPosition && (
                <span className="verified-locked-tag">
                  <CheckCircle2 size={13} /> 水平線已固定，可以切去「立體方塊」練畫！
                </span>
              )}
            </div>
          )}
        </div>
        <button
          type="button"
          className="coach-close"
          onClick={onDismiss}
          aria-label="收起驗證提示"
        >
          <X size={15} />
        </button>
      </div>
    );
  }

  const activeVPObj = vps[activeVP];
  let message = '';
  let showStepper = false;

  if (toolMode === 'rays') {
    message = `【拉延伸線】喺相片任何位一撳一拖，即刻由 ${activeVPObj.shortLabel} 射出專屬透視線！用嚟對準門窗、招牌、路燈頂，睇清空間點樣收束。`;
  } else if (toolMode === 'box') {
    if (box.tutorialStep > 0) {
      showStepper = true;
      const list = perspectiveType === '1pt' ? TUTORIAL_STEPS_1PT : TUTORIAL_STEPS_2PT;
      message = list[box.tutorialStep] || list[1];
    } else {
      const hY = getHorizonYAtX(horizon, box.x, imageWidth);
      const topY = box.y - box.height / 2;
      const botY = box.y + box.height / 2;
      if (botY < hY - 6) {
        message =
          '【仰視立體】方塊高過黃色水平線（高過眼睛）→ 你會睇到佢嘅「底面（綠色）」、睇唔到頂面！試下拖落去水平線下面對比一下。';
      } else if (topY > hY + 6) {
        message =
          '【俯視立體】方塊低過黃色水平線（低過眼睛）→ 你會睇到佢嘅「頂面（黃色）」、睇唔到底面！試下左右拖近消失點，睇側面點樣變窄。';
      } else {
        message =
          '【平視立體】方塊橫跨黃色水平線（同眼睛齊平）→ 頂面同底面都睇唔到，淨係睇到側面！試下向上或向下拖過水平線。';
      }
    }
  } else {
    message =
      '【移動畫布】單指拖拉移動畫面、雙指縮放。試下縮細張相，好多真實相片嘅消失點其實係喺「相片邊框出面」！';
  }

  return (
    <div className="coach-banner">
      <Lightbulb size={16} className="coach-icon" />
      <div className="coach-body">
        <div className="coach-text">{message}</div>
        {showStepper && (
          <div className="coach-stepper">
            <button
              type="button"
              className="mini-step-btn"
              disabled={box.tutorialStep <= 1}
              onClick={() => onChangeTutorialStep(Math.max(1, box.tutorialStep - 1))}
            >
              <ChevronLeft size={14} /> 上一步
            </button>
            <span className="step-counter">第 {box.tutorialStep} / 5 步</span>
            <button
              type="button"
              className="mini-step-btn"
              onClick={() =>
                onChangeTutorialStep(box.tutorialStep >= 5 ? 0 : box.tutorialStep + 1)
              }
            >
              {box.tutorialStep >= 5 ? '完成（自由模式）' : '下一步'} <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>
      <button type="button" className="coach-close" onClick={onDismiss} aria-label="收起教學提示">
        <X size={15} />
      </button>
    </div>
  );
};
