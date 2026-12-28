import Link from "next/link";
import { LucideIcon } from "lucide-react";

type ListItemProps = {
  label: string;
  icon: LucideIcon;
  href: string;
  isActive?: boolean;
  onClick?: () => void;
};

export default function ListItem({
  label,
  icon: Icon,
  href,
  isActive = false,
  onClick,
}: ListItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center text-sm p-2 gap-2 hover:bg-hover cursor-pointer  ${isActive ? "text-foreground bg-primary/10" : "text-text hover:bg-primary-light hover:text-background"}`}
    >
      <Icon size={15} />
      <p>{label}</p>
    </Link>
  );
}
