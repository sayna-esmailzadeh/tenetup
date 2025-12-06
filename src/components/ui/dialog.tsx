import { ReactNode, useRef } from "react";
import clsx from "clsx";
import { FiX } from "react-icons/fi";

export const Dialog = ({
  children,
  open,
  onClose,
}: {
  children: ReactNode;
  open: boolean;
  onClose: () => void;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  if (!open) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current && containerRef.current.contains(e.target as Node))
      return;

    onClose();
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 md:p-3"
      onClick={handleOverlayClick}
    >
      <div
        ref={containerRef}
        className={clsx(
          "bg-white rounded-xl shadow-lg max-w-lg w-full",
          "sm:rounded-xl sm:max-w-lg",
          "max-sm:w-full max-sm:h-full max-sm:rounded-none"
        )}
      >
        {children}
      </div>
    </div>
  );
};

Dialog.Header = (({
  title,
  onClose,
  className,
}: {
  title: string;
  onClose: () => void;
  className?: string;
}) => (
  <div
    className={clsx(
      "p-4 border-b flex items-center justify-between bg-black text-white rounded-t-xl",
      "max-sm:rounded-none",
      className
    )}
  >
    <h6 className="font-semibold">{title}</h6>
    <FiX className="cursor-pointer text-xl text-white" onClick={onClose} />
  </div>
)) as React.FC<{ title: string; onClose: () => void; className?: string }>;

Dialog.Header.displayName = "Dialog.Header";

Dialog.Body = (({
  children,
  bodyClass,
}: {
  children: ReactNode;
  bodyClass?: string;
}) => (
  <div className={`md:px-5 px-3 py-8 ${bodyClass ?? ""}`}>{children}</div>
)) as React.FC<{ children: ReactNode; bodyClass?: string }>;

Dialog.Body.displayName = "Dialog.Body";

Dialog.Footer = (({ children }: { children: ReactNode }) => (
  <div className="">{children}</div>
)) as React.FC<{ children: ReactNode }>;

Dialog.Footer.displayName = "Dialog.Footer";
