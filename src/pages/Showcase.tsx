import { useState } from "react";
import { CircleAlert, Lightbulb } from "lucide-react";
import { Button, IconButton, Modal } from "../components/ui/Controls";
import { Board } from "../components/game/Board";
import { crystal, samples } from "../levels/crystal";
export function Showcase() {
  const [show, setShow] = useState(false);
  return (
    <main className="p-8 max-w-6xl mx-auto grid gap-6">
      <h1 className="text-2xl">LOST SIGNAL · Bảng mẫu</h1>
      <div className="flex flex-wrap items-center gap-4">
        <Button className="primary" onClick={() => setShow(true)}>
          Gợi ý
        </Button>
        <IconButton tip="Gợi ý" onClick={() => setShow(true)}>
          <Lightbulb />
        </IconButton>
        <Button busy />
        <Button disabled>Đặt lại</Button>
        <progress value={2} max={3} />
      </div>
      <div className="error flex gap-2" role="alert">
        <CircleAlert />
        {samples.error.message}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[false, true].map((lit) => (
          <section
            key={String(lit)}
            className="panel h-80 grid-rows-[auto_1fr]"
          >
            <h2 className="p-4">{lit ? "Đã cấp điện" : "Mất điện"}</h2>
            <Board level={crystal} robot={crystal.robot} lit={lit} />
          </section>
        ))}
      </div>
      {show && (
        <Modal title="Gợi ý" close={() => setShow(false)}>
          <p>Số 1 trong move(1) có ý nghĩa gì nhỉ?</p>
        </Modal>
      )}
    </main>
  );
}
