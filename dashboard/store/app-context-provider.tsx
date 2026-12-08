import { AuthProvider } from "./auth-context";

export default function AppContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
