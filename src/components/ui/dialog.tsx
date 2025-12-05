import { ReactNode } from "react";
import { DialogHeader } from "./dialog-header";

export const Dialog = ({ children }: { children: ReactNode }) => {
  return <div>{children}</div>;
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
  <DialogHeader title={title} onClose={onClose} className={className} />
)) as React.FC<{ title: string; onClose: () => void; className?: string }>;

Dialog.Header.displayName = "Dialog.Header";

Dialog.Body = (({
  children,
  bodyClass,
}: {
  children: ReactNode;
  bodyClass?: string;
}) => (
  <div className={`px-5 py-8 ${bodyClass ?? ""}`}>{children}</div>
)) as React.FC<{ children: ReactNode; bodyClass?: string }>;

Dialog.Body.displayName = "Dialog.Body";

Dialog.Footer = (({ children }: { children: ReactNode }) => (
  <div className="px-5 py-3">{children}</div>
)) as React.FC<{ children: ReactNode }>;

Dialog.Footer.displayName = "Dialog.Footer";
