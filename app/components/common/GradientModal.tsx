"use client";

import { ReactNode, useEffect } from "react";

type GradientModalProps = {
  isOpen: boolean;
  onClose: () => void;
  headerBg: string;
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  accentColor?: string;
  children: ReactNode;
};

export default function GradientModal({
  isOpen,
  onClose,
  headerBg,
  icon,
  title,
  subtitle,
  accentColor = "#cb0100",
  children
}: GradientModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <style jsx>{`
                .custom-scrollbar {
                    scrollbar-width: thin;
                    scrollbar-color: ${accentColor} rgba(248, 249, 250, 0.8);
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 12px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(248, 249, 250, 0.8);
                    border-radius: 20px;
                    margin: 10px 0;
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: linear-gradient(180deg,
                        ${accentColor} 0%,
                        ${accentColor}99 30%,
                        ${accentColor}66 70%,
                        ${accentColor}33 100%);
                    border-radius: 20px;
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 0 2px 8px ${accentColor}33;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(180deg,
                        ${accentColor} 0%,
                        ${accentColor}cc 30%,
                        ${accentColor}99 70%,
                        ${accentColor}66 100%);
                    box-shadow: 0 4px 12px ${accentColor}40;
                }
            `}</style>

      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
        <div
          className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-white sticky top-0 z-10" style={{ background: headerBg }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {icon ? <div className="text-3xl">{icon}</div > : null
                }
                <div>
                  <h2 className="text-2xl font-bold">{title}</h2>
                  {
                    subtitle ? <p className="text-white/90 text-sm">{subtitle}</p> : null}
                </div >
              </div >
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 text-2xl font-bold w-8 h-8 flex items-center justify-center"
                aria-label="Close"
              >
                ×
              </button >
            </div >
          </div >
          <div className="p-6 space-y-6">
            {children}
          </div >
        </div >
      </div >
    </>
  );
}


