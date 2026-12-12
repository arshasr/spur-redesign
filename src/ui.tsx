import { createContext, useContext, type ComponentProps } from "react";
import {
  Camera,
  MessageSquareText,
  Globe,
  MessagesSquare,
  MessageSquare,
} from "lucide-react";
export const actions = createContext<(target: string) => void>(() => {});
export function Btn({
  to = "",
  onClick,
  ...props
}: ComponentProps<"button"> & { to?: string }) {
  const open = useContext(actions);
  return (
    <button
      {...props}
      onClick={
        onClick ??
        ((event) => {
          event.currentTarget.focus({ preventScroll: true });
          open(to || "placeholder");
        })
      }
    />
  );
}
export function Logo() {
  return (
    <span className="logo">
      <MessageSquare fill="white" strokeWidth={0} />
    </span>
  );
}
export function Channel({ name }: { name: string }) {
  const Icon =
    name === "Instagram"
      ? Camera
      : name === "WhatsApp"
        ? MessageSquareText
        : name === "Messenger"
          ? MessagesSquare
          : Globe;
  return (
    <span className={"icon " + name}>
      <Icon />
    </span>
  );
}
