import { useState } from "react";
import { AppRoutes } from "../routes/AppRoutes";
export function App() {
  const [assisted, setAssisted] = useState(true);
  const [reduced, setReduced] = useState(
    () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
  );
  return (
    <div className={reduced ? "reduced" : ""}>
      <AppRoutes
        assisted={assisted}
        setAssisted={setAssisted}
        reduced={reduced}
        setReduced={setReduced}
      />
    </div>
  );
}
