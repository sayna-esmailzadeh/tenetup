import clsx from "clsx";
import "./dialog-header.css";
import { FiX } from "react-icons/fi";

interface DialogHeaderProps {
  title: string;
  onClose: () => void;
  className?: string;
}

export function DialogHeader({ title, onClose, className }: DialogHeaderProps) {
  return (
    <div className={clsx("dialog-header", className)}>
      <h6>{title}</h6>
      <FiX className="close-button" onClick={onClose} />
    </div>
  );
}
