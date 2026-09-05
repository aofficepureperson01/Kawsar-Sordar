import React, { useState, useRef } from 'react';
import { X, Upload, Sliders, RefreshCw, Check, Download, Camera, Eye, Sparkles } from 'lucide-react';
import { Language } from '../types/portfolio';

interface PhotoEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentAvatar: string;
  onSaveAvatar: (newAvatarUrl: string) => void;
}

export const PhotoEditorModal: React.FC<PhotoEditorModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentAvatar,
  onSaveAvatar,
}) => {
  const [previewImage, setPreviewImage] = useState<string>(currentAvatar);
  const [zoom, setZoom] = useState<number>(1);
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [positionY, setPositionY] = useState<number>(0);
  const [positionX, setPositionX] = useState<number>(0);
  const [isSaved, setIsSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPreviewImage(event.target.result as string);
          setIsSaved(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setZoom(1);
    setBrightness(100);
    setContrast(100);
    setPositionX(0);
    setPositionY(0);
  };

  const handleApply = () => {
    // Render to a canvas with filters to produce a final optimized data URL
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = previewImage;

    img.onload = () => {
      canvas.width = 600;
      canvas.height = 600;

      if (ctx) {
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 600, 600);

        const scaledW = 600 * zoom;
        const scaledH = 600 * zoom;
        const offsetX = (600 - scaledW) / 2 + (positionX * 3);
        const offsetY = (600 - scaledH) / 2 + (positionY * 3);

        ctx.drawImage(img, offsetX, offsetY, scaledW, scaledH);
        const finalUrl = canvas.toDataURL('image/jpeg', 0.92);

        onSaveAvatar(finalUrl);
        setIsSaved(true);
        setTimeout(() => {
          setIsSaved(false);
          onClose();
        }, 1200);
      }
    };

    // If already loaded or fallback
    if (img.complete) {
      img.onload(new Event('load'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'প্রোফাইল ছবি এডিট ও পরিবর্তন' : 'Edit & Upload Profile Photo'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'আপনার ডিভাইস থেকে মূল ছবি নির্বাচন করুন ও এডিট করুন' : 'Select your original photo file from device and adjust'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Upload Button Box */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-800/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'bn' ? 'আপনার মূল ছবি (Profile Photo tow.jpeg) আপলোড করুন' : 'Upload your photo (Profile Photo tow.jpeg)'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? 'JPG, JPEG, PNG ফরম্যাট সমর্থিত' : 'Supports JPG, JPEG, PNG format'}
                </div>
              </div>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all cursor-pointer flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              {lang === 'bn' ? 'ফাইল সিলেক্ট করুন' : 'Choose File'}
            </button>
          </div>

          {/* Interactive Preview Canvas */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-4 border-teal-500/80 shadow-xl bg-slate-950">
              <img
                src={previewImage}
                alt="Profile Preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-150"
                style={{
                  transform: `scale(${zoom}) translate(${positionX}px, ${positionY}px)`,
                  filter: `brightness(${brightness}%) contrast(${contrast}%)`,
                }}
              />
              <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] text-white font-mono">
                {Math.round(zoom * 100)}%
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {lang === 'bn' ? 'লাইভ প্রিভিউ (ওয়েবসাইটে হুবহু এমন দেখাবে)' : 'Live Preview (exactly how it will look on website)'}
            </p>
          </div>

          {/* Sliders & Editing Controls */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-teal-500" />
                {lang === 'bn' ? 'ছবি এডিটিং কন্ট্রোলস' : 'Photo Adjustment Controls'}
              </span>
              <button
                onClick={handleReset}
                className="text-xs text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                {lang === 'bn' ? 'রিসেট' : 'Reset'}
              </button>
            </div>

            {/* Zoom Slider */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                <span>{lang === 'bn' ? 'জুম (Zoom / Scale)' : 'Zoom / Scale'}</span>
                <span className="font-mono">{Math.round(zoom * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="2.2"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>

            {/* Brightness Slider */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                <span>{lang === 'bn' ? 'উজ্জ্বলতা (Brightness)' : 'Brightness'}</span>
                <span className="font-mono">{brightness}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="140"
                step="2"
                value={brightness}
                onChange={(e) => setBrightness(parseInt(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>

            {/* Contrast Slider */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                <span>{lang === 'bn' ? 'কনট্রাস্ট (Contrast)' : 'Contrast'}</span>
                <span className="font-mono">{contrast}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="140"
                step="2"
                value={contrast}
                onChange={(e) => setContrast(parseInt(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>

            {/* Vertical Position */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                <span>{lang === 'bn' ? 'উপরে-নিচে স্থানান্তর (Vertical Position)' : 'Vertical Shift'}</span>
                <span className="font-mono">{positionY}px</span>
              </div>
              <input
                type="range"
                min="-40"
                max="40"
                step="1"
                value={positionY}
                onChange={(e) => setPositionY(parseInt(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Helpful Persistent tip */}
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 text-xs text-amber-800 dark:text-amber-300">
            <strong>💡 {lang === 'bn' ? 'স্থায়ীভাবে প্রোজেক্ট কোডে সেভ করার নিয়ম:' : 'To permanently commit to project files:'}</strong>
            <p className="mt-1">
              {lang === 'bn'
                ? 'এখানে "প্রোফাইলে যুক্ত করুন" বাটনে চাপ দিলে আপনার ব্রাউজারে এটি সাথে সাথে সেভ হয়ে যাবে। আর কোডবেসে স্থায়ী ফাইল হিসেবে রাখতে ফাইল এক্সপ্লোরার থেকে ছবিটি "public/avatar.jpg" ফোল্ডারে পেস্ট করতে পারেন।'
                : 'Clicking "Save & Set as Profile Photo" saves it immediately. You can also drop your image into "public/avatar.jpg" in the project file explorer.'}
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'বাতিল' : 'Cancel'}
          </button>

          <button
            onClick={handleApply}
            className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4 text-white" />
                {lang === 'bn' ? 'সফলভাবে যুক্ত হয়েছে!' : 'Saved Successfully!'}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {lang === 'bn' ? 'প্রোফাইলে যুক্ত ও সংরক্ষণ করুন' : 'Save & Set as Profile Photo'}
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
