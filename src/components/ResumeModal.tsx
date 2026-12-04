import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <h2 id="resume-modal-title" className="modal-title">
              Harsh_Sahu_Resume.pdf
            </h2>
            <span className="modal-subtitle">{PROFILE.name} · Resume</span>
          </div>

          <div className="modal-actions">
            <a
              href={PROFILE.resumePdfPath}
              download="Harsh_Sahu_Resume.pdf"
              className="link-primary modal-download"
            >
              Download PDF
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close resume viewer"
            >
              Close
            </button>
          </div>
        </div>

        <div className="modal-body">
          <object
            data={`${PROFILE.resumePdfPath}#view=FitH`}
            type="application/pdf"
            className="resume-frame"
            aria-label="Harsh Sahu Resume PDF"
          >
            <div className="resume-fallback">
              <p>Inline PDF preview is not supported in this browser.</p>
              <a
                href={PROFILE.resumePdfPath}
                download="Harsh_Sahu_Resume.pdf"
                className="link-primary"
              >
                Download Harsh_Sahu_Resume.pdf
              </a>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
