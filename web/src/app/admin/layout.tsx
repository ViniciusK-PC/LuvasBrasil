import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s | Painel" },
  robots: { index: false },
};

export default function LayoutAdmin({ children }: LayoutProps<"/admin">) {
  return children;
}
