import React from 'react';
import {
  Box,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Eye,
  EyeOff,
  Grid,
  Hand,
  Lightbulb,
  Lock,
  Minus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Unlock,
} from 'lucide-react';
import {
  CustomRay,
  GuideSegment,
  HorizonState,
  PerspectiveBoxState,
  PerspectiveType,
  ToolMode,
  VanishingPoint,
  VPId,
} from '../types/perspective';

interface BottomDockProps {
  toolMode: ToolMode;
  onChangeToolMode: (m: ToolMode) => void;
  perspectiveType: PerspectiveType;
  activeVP: VPId;
  onChangeActiveVP: (id: VPId) => void;
  vps: Record<VPId, VanishingPoint>;
  onToggleVPGrid: (id: VPId) => void;
  onChangeVPGridDensity: (id: VPId, deg: number) => void;
  onToggleVPLockToHorizon: (id: VPId) => void;
  horizon: HorizonState;
  onUpdateHorizon: (patch: Partial<HorizonState>) => void;
  onAlignHorizonToVPs: () => void;
  segments: GuideSegment[];
  onUndoSegment: () => void;
  onClearSegments: () => void;
  customRays: CustomRay[];
  onUndoCustomRay: () => void;
  onClearCustomRays: () => void;
  box: PerspectiveBoxState;
  onUpdateBox: (patch: Partial<PerspectiveBoxState>) => void;
  imageOpacity: number;
  onChangeImageOpacity: (v: number) => void;
  imageGrayscale: boolean;
  onToggleImageGrayscale: () => void;
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  coachVisible: boolean;
  onToggleCoach: () => void;
  onResetView: () => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  toolMode,
  onChangeToolMode,
  perspectiveType,
  activeVP,
  onChangeActiveVP,
  vps,
  onToggleVPGrid,
  onChangeVPGridDensity,
  onToggleVPLockToHorizon,
  horizon,
  onUpdateHorizon,
  onAlignHorizonToVPs,
  segments,
  onUndoSegment,
  onClearSegments,
  customRays,
  onUndoCustomRay,
  onClearCustomRays,
  box,
  onUpdateBox,
  imageOpacity,
  onChangeImageOpacity,
  imageGrayscale,
  onToggleImageGrayscale,
  drawerOpen,
  onToggleDrawer,
  coachVisible,
  onToggleCoach,
  onResetView,
}) => {
  const activeVPIds: VPId[] =
    perspectiveType === '1pt'
      ? ['vp1']
      : perspectiveType === '2pt'
      ? ['vp1', 'vp2']
      : ['vp1', 'vp2', 'vp3'];

  const curVP = vps[activeVP];

  return (
    <div className="bottom-dock-wrapper">
      {/* Collapsible Controls Drawer */}
      {drawerOpen && (
        <div className="control-drawer">
          <div className="drawer-header">
            <span className="drawer-title">
              {toolMode === 'find-vp' && '🎯 搵消失點與水平線設定'}
              {toolMode === 'rays' && '🕸️ 延伸線與放射透視網格'}
              {toolMode === 'box' && '🧊 3D 透視方塊與 5 步教學'}
              {toolMode === 'pan' && '🖼️ 畫布與水平線設定'}
            </span>
            <button type="button" className="drawer-close-btn" onClick={onToggleDrawer}>
              收起 <ChevronDown size={15} />
            </button>
          </div>

          <div className="drawer-scroll">
            {/* VP Selector Strip for find-vp and rays */}
            {(toolMode === 'find-vp' || toolMode === 'rays') && (
              <div className="control-section">
                <div className="section-label">目前操作嘅消失點（分色辨認）</div>
                <div className="vp-chip-row">
                  {activeVPIds.map((id) => {
                    const vp = vps[id];
                    const isSelected = activeVP === id;
                    const count =
                      toolMode === 'find-vp'
                        ? segments.filter((s) => s.vpId === id).length
                        : customRays.filter((r) => r.vpId === id).length;
                    return (
                      <button
                        key={id}
                        type="button"
                        className={`vp-chip ${isSelected ? 'selected' : ''}`}
                        style={{
                          borderColor: isSelected ? vp.color : 'rgba(148,163,184,0.28)',
                          backgroundColor: isSelected ? `${vp.color}28` : 'rgba(15,23,42,0.7)',
                        }}
                        onClick={() => onChangeActiveVP(id)}
                      >
                        <span className="vp-dot" style={{ backgroundColor: vp.color }} />
                        <span>{vp.label}</span>
                        {count > 0 && <span className="vp-badge">{count}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode-specific controls */}
            {toolMode === 'find-vp' && (
              <div className="control-section">
                <div className="btn-row">
                  <button
                    type="button"
                    className="action-btn"
                    onClick={onUndoSegment}
                    disabled={segments.length === 0}
                  >
                    <RotateCcw size={14} /> 復原上一條線
                  </button>
                  <button
                    type="button"
                    className="action-btn danger-btn"
                    onClick={onClearSegments}
                    disabled={segments.length === 0}
                  >
                    <Trash2 size={14} /> 清除全部找點線
                  </button>
                  {perspectiveType !== '1pt' && (
                    <button type="button" className="action-btn gold-btn" onClick={onAlignHorizonToVPs}>
                      <Minus size={14} /> 水平線對齊 VP1–VP2
                    </button>
                  )}
                </div>
              </div>
            )}

            {toolMode === 'rays' && (
              <div className="control-section">
                <div className="btn-row">
                  <button
                    type="button"
                    className={`action-btn ${curVP.showGrid ? 'active-btn' : ''}`}
                    onClick={() => onToggleVPGrid(activeVP)}
                  >
                    <Grid size={14} /> {curVP.shortLabel} 放射網格：{curVP.showGrid ? '開' : '關'}
                  </button>
                  <button
                    type="button"
                    className="action-btn"
                    onClick={onUndoCustomRay}
                    disabled={customRays.length === 0}
                  >
                    <RotateCcw size={14} /> 復原上條拉線
                  </button>
                  <button
                    type="button"
                    className="action-btn danger-btn"
                    onClick={onClearCustomRays}
                    disabled={customRays.length === 0}
                  >
                    <Trash2 size={14} /> 清空拉線
                  </button>
                </div>

                {curVP.showGrid && (
                  <label className="slider-row">
                    <span>{curVP.shortLabel} 網格角度間隔（{curVP.gridDensity}°）</span>
                    <input
                      type="range"
                      min={6}
                      max={24}
                      step={2}
                      value={curVP.gridDensity}
                      onChange={(e) => onChangeVPGridDensity(activeVP, Number(e.target.value))}
                    />
                  </label>
                )}
              </div>
            )}

            {toolMode === 'box' && (
              <div className="control-section">
                <div className="btn-row">
                  <button
                    type="button"
                    className={`action-btn ${box.visible ? 'active-btn' : ''}`}
                    onClick={() => onUpdateBox({ visible: !box.visible })}
                  >
                    {box.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                    {box.visible ? '顯示方塊中' : '已隱藏方塊'}
                  </button>
                  <button
                    type="button"
                    className={`action-btn ${box.showConstruction ? 'active-btn' : ''}`}
                    onClick={() => onUpdateBox({ showConstruction: !box.showConstruction })}
                  >
                    延伸輔助線：{box.showConstruction ? '開' : '關'}
                  </button>
                </div>

                <div className="section-label" style={{ marginTop: 8 }}>
                  一步步學畫立體（點選步驟逐步拆解）
                </div>
                <div className="step-pills">
                  {[
                    { step: 0, label: '完整立體' },
                    { step: 1, label: '① 水平線' },
                    { step: 2, label: '② 前邊線' },
                    { step: 3, label: '③ 連消失點' },
                    { step: 4, label: '④ 截闊度' },
                    { step: 5, label: '⑤ 補頂底' },
                  ].map((s) => (
                    <button
                      key={s.step}
                      type="button"
                      className={`step-pill ${box.tutorialStep === s.step ? 'active' : ''}`}
                      onClick={() => onUpdateBox({ visible: true, tutorialStep: s.step })}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className="sliders-grid">
                  <label className="slider-row">
                    <span>高度（{Math.round(box.height)}）</span>
                    <input
                      type="range"
                      min={50}
                      max={380}
                      value={box.height}
                      onChange={(e) => onUpdateBox({ height: Number(e.target.value) })}
                    />
                  </label>
                  {perspectiveType === '1pt' ? (
                    <>
                      <label className="slider-row">
                        <span>正面闊度（{Math.round(box.width1pt)}）</span>
                        <input
                          type="range"
                          min={60}
                          max={420}
                          value={box.width1pt}
                          onChange={(e) => onUpdateBox({ width1pt: Number(e.target.value) })}
                        />
                      </label>
                      <label className="slider-row">
                        <span>透視深度（{Math.round(box.depthRatio * 100)}%）</span>
                        <input
                          type="range"
                          min={12}
                          max={62}
                          value={Math.round(box.depthRatio * 100)}
                          onChange={(e) => onUpdateBox({ depthRatio: Number(e.target.value) / 100 })}
                        />
                      </label>
                    </>
                  ) : (
                    <>
                      <label className="slider-row">
                        <span>左面延伸（{Math.round(box.leftRatio * 100)}%）</span>
                        <input
                          type="range"
                          min={12}
                          max={58}
                          value={Math.round(box.leftRatio * 100)}
                          onChange={(e) => onUpdateBox({ leftRatio: Number(e.target.value) / 100 })}
                        />
                      </label>
                      <label className="slider-row">
                        <span>右面延伸（{Math.round(box.rightRatio * 100)}%）</span>
                        <input
                          type="range"
                          min={12}
                          max={58}
                          value={Math.round(box.rightRatio * 100)}
                          onChange={(e) => onUpdateBox({ rightRatio: Number(e.target.value) / 100 })}
                        />
                      </label>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Horizon Line & Photo Controls (always handy!) */}
            <div className="control-section divider-top">
              <div className="section-label">📏 固定水平線（視平線）與相片顯示</div>
              <div className="btn-row">
                <button
                  type="button"
                  className={`action-btn ${horizon.visible ? 'gold-btn' : ''}`}
                  onClick={() => onUpdateHorizon({ visible: !horizon.visible })}
                >
                  {horizon.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                  水平線
                </button>
                <button
                  type="button"
                  className={`action-btn ${horizon.lockedPosition ? 'active-btn' : ''}`}
                  onClick={() => onUpdateHorizon({ lockedPosition: !horizon.lockedPosition })}
                >
                  {horizon.lockedPosition ? <Lock size={14} /> : <Unlock size={14} />}
                  {horizon.lockedPosition ? '已固定位置' : '可拖拉位置'}
                </button>
                <button
                  type="button"
                  className={`action-btn ${vps.vp1.lockToHorizon ? 'active-btn' : ''}`}
                  onClick={() => {
                    onToggleVPLockToHorizon('vp1');
                    onToggleVPLockToHorizon('vp2');
                  }}
                >
                  消失點貼水平線：{vps.vp1.lockToHorizon ? '開' : '關'}
                </button>
                <button
                  type="button"
                  className={`action-btn ${imageGrayscale ? 'active-btn' : ''}`}
                  onClick={onToggleImageGrayscale}
                >
                  灰階睇線：{imageGrayscale ? '開' : '關'}
                </button>
                <button type="button" className="action-btn" onClick={onResetView}>
                  重設視角
                </button>
              </div>

              <div className="sliders-grid">
                <label className="slider-row">
                  <span>水平線傾斜（{horizon.angleDeg.toFixed(1)}°）</span>
                  <input
                    type="range"
                    min={-15}
                    max={15}
                    step={0.5}
                    value={horizon.angleDeg}
                    onChange={(e) => onUpdateHorizon({ angleDeg: Number(e.target.value) })}
                  />
                </label>
                <label className="slider-row">
                  <span>相片透明度（{Math.round(imageOpacity * 100)}%）</span>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    step={5}
                    value={Math.round(imageOpacity * 100)}
                    onChange={(e) => onChangeImageOpacity(Number(e.target.value) / 100)}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Mobile Bottom Navigation Dock */}
      <nav className="bottom-dock" aria-label="主要工具">
        <button
          type="button"
          className={`dock-btn ${toolMode === 'find-vp' ? 'active' : ''}`}
          onClick={() => onChangeToolMode('find-vp')}
        >
          <Crosshair size={20} />
          <span>搵消失點</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${toolMode === 'rays' ? 'active' : ''}`}
          onClick={() => onChangeToolMode('rays')}
        >
          <Grid size={20} />
          <span>拉延伸線</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${toolMode === 'box' ? 'active' : ''}`}
          onClick={() => {
            onChangeToolMode('box');
            if (!box.visible) onUpdateBox({ visible: true });
          }}
        >
          <Box size={20} />
          <span>立體方塊</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${toolMode === 'pan' ? 'active' : ''}`}
          onClick={() => onChangeToolMode('pan')}
        >
          <Hand size={20} />
          <span>移動畫布</span>
        </button>

        <div className="dock-divider" />

        <button
          type="button"
          className={`dock-btn ${coachVisible ? 'coach-on' : ''}`}
          onClick={onToggleCoach}
          title="開關透視解說提示"
        >
          <Lightbulb size={19} />
          <span>教學提示</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${drawerOpen ? 'active' : ''}`}
          onClick={onToggleDrawer}
          title="展開詳細設定"
        >
          {drawerOpen ? <ChevronDown size={20} /> : <SlidersHorizontal size={19} />}
          <span>設定</span>
          {!drawerOpen && <ChevronUp size={11} className="drawer-caret" />}
        </button>
      </nav>
    </div>
  );
};
