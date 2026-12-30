import { crystal } from "../../levels/crystal";
export function Robot() {
  return (
    <svg
      className="rover"
      role="img"
      aria-label="Robot nhìn sang phải"
      viewBox="0 0 84 76"
      shapeRendering="crispEdges"
    >
      <ellipse cx="36" cy="69" rx="31" ry="6" fill="#081524" opacity=".65" />
      <path
        fill="#0b172a"
        d="M11 46h47v6h5v13h-5v5H10v-5H5V51h6zM14 0h4v22h-4z"
      />
      <path fill="#ff935b" d="M12 0h8v7h-8zM8 21h12v18H8z" />
      <path fill="#647593" d="M10 54h47v10H10z" />
      <path
        stroke="#17273c"
        strokeWidth="5"
        strokeDasharray="4 5"
        d="M13 59h45"
      />
      <path
        fill="#acbdd1"
        stroke="#14263c"
        strokeWidth="3"
        d="M15 37h38v18H15zM15 15h5v-5h34v4h6v25h-6v4H20v-4h-5z"
      />
      <path fill="#f6f7ef" d="M20 16h4v-3h28v4h5v18H20zM23 45h27v7H23z" />
      <path fill="#ff864d" d="M23 13h13v6H23zM31 45h14v6H31zM12 22h10v13H12z" />
      <rect x="28" y="19" width="31" height="19" rx="6" fill="#08192b" />
      <path fill="#72fff0" d="M37 24h4v9h-4zM50 24h4v9h-4zM69 29l12 9-12 9z" />
    </svg>
  );
}
export function Gem() {
  return (
    <svg role="img" aria-label="Pha lê" className="gem" viewBox="0 0 60 80">
      <ellipse
        cx="30"
        cy="72"
        rx="25"
        ry="5"
        fill="none"
        stroke="#cb98ff"
        strokeWidth="2"
      />
      <path
        d="M30 3 53 24 44 53 30 67 14 52 7 24Z"
        fill="#9455ff"
        stroke="#f2caff"
        strokeWidth="2"
      />
      <path d="m30 4 9 23-9 39-10-39Z" fill="#e6b1ff" />
      <path d="m30 4-10 23-12-3Z" fill="white" />
      <path d="m8 24 12 3 10 39-16-14Z" fill="#b676ff" />
      <path d="m39 27 13-3-8 28-14 14Z" fill="#764bdf" />
      <path d="m30 4 22 20-13 3Z" fill="#ffc9ff" />
    </svg>
  );
}
export function Board({ lit }: { lit: boolean }) {
  const { rows, cols, robot, goal, walls } = crystal;
  return (
    <div className={"bay " + (lit ? "lit" : "")}>
      <div
        className="board"
        aria-label="Bản đồ phòng"
        style={{
          gridTemplateColumns: `repeat(${cols},1fr)`,
          aspectRatio: `${cols}/${rows}`,
        }}
      >
        {Array.from({ length: cols * rows }, (_, i) => {
          const col = (i % cols) + 1,
            row = Math.floor(i / cols) + 1;
          const here = (p: { col: number; row: number }) =>
            p.col === col && p.row === row;
          const wall = walls.some(here);
          return (
            <div
              key={i}
              className={"tile " + (wall ? "wall" : here(goal) ? "target" : "")}
              title={`Hàng ${row}, cột ${col}`}
            >
              {wall ? (
                <span role="img" aria-label="Tường" />
              ) : here(robot) ? (
                <Robot />
              ) : here(goal) ? (
                <Gem />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
