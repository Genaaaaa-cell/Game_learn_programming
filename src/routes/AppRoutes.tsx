import { Showcase } from "../pages/Showcase";
import { Routes, Route, Navigate } from "react-router-dom";
import { Home } from "../pages/Home";
import { Play } from "../pages/Play";
export type Options = {
  assisted: boolean;
  setAssisted: (v: boolean) => void;
  reduced: boolean;
  setReduced: (v: boolean) => void;
};
export function AppRoutes(props: Options) {
  return (
    <Routes>
      {import.meta.env.DEV && <Route path="/ui" element={<Showcase />} />}
      <Route path="/" element={<Home {...props} />} />
      <Route path="/play" element={<Play {...props} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
