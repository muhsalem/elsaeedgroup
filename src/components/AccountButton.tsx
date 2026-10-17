import { Link } from "@tanstack/react-router";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function AccountButton() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return (
    <Button asChild variant="outline" size="sm" className="gap-1">
      {user ? (
        <Link to="/account">
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">حسابي</span>
        </Link>
      ) : (
        <Link to="/auth">
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">دخول</span>
        </Link>
      )}
    </Button>
  );
}
