import React, { useRef } from 'react';
import {
  Camera,
  Download,
  Image as ImageIcon,
  Maximize2,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PerspectiveType } from '../types/perspective';

interface TopModeBarProps {
  perspectiveType: PerspectiveType;
  onChangePerspectiveType: (mode: PerspectiveType) => void;
  onOpenPhotoModal: () => void;
  onUploadFile: (file: File) => void;
  onAutoDetect: () => void;
  isDetecting: boolean;
  onFitVPs: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onExportPng: () => void;
}

export const TopModeBar: React.FC<TopModeBarProps> = ({
  perspectiveType,
  onChangePerspectiveType,
  onOpenPhotoModal,
  onUploadFile,
  onAutoDetect,
  isDetecting,
  onFitVPs,
  onZoomIn,
  onZoomOut,
  onExportPng,
}) => {
  const quickFileRef = useRef<HTMLInputElement>(null);

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <button
          type="button"
          className="icon-pill primary-pill"
          onClick={onOpenPhotoModal}
          title="揀相／練習圖"
        >
          <ImageIcon size={16} />
          <span>相片／練習圖</span>
        </button>

        <button
          type="button"
          className="icon-btn mobile-camera-btn"
          onClick={() => quickFileRef.current?.click()}
          title="直接影相或揀相"
          aria-label="直接影相或揀相"
        >
          <Camera size={17} />
        </button>
        <input
          ref={quickFileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onUploadFile(f);
            e.target.value = '';
          }}
        />
      </div>

      <div className="segmented-control" role="tablist" aria-label="透視類型">
        {(
          [
            { id: '1pt', label: '1點' },
            { id: '2pt', label: '2點' },
            { id: '3pt', label: '3點' },
          ] as { id: PerspectiveType; label: string }[]
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={perspectiveType === opt.id}
            className={`seg-btn ${perspectiveType === opt.id ? 'active' : ''}`}
            onClick={() => onChangePerspectiveType(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="top-bar-right">
        <button
          type="button"
          className="icon-pill accent-pill"
          onClick={onAutoDetect}
          disabled={isDetecting}
          title="自動偵測相片消失點"
        >
          <Sparkles size={15} />
          <span className="hide-xs">{isDetecting ? '分析中…' : '自動搵點'}</span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onFitVPs}
          title="縮放至睇晒相片同消失點"
          aria-label="縮放至睇晒消失點"
        >
          <Maximize2 size={16} />
        </button>
        <button
          type="button"
          className="icon-btn hide-sm"
          onClick={onZoomIn}
          title="放大"
          aria-label="放大"
        >
          <ZoomIn size={16} />
        </button>
        <button
          type="button"
          className="icon-btn hide-sm"
          onClick={onZoomOut}
          title="縮細（睇畫面外消失點）"
          aria-label="縮細"
        >
          <ZoomOut size={16} />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onExportPng}
          title="匯出帶透視線嘅 PNG 參考圖"
          aria-label="匯出參考圖"
        >
          <Download size={16} />
        </button>
      </div>
    </header>
  );
};
