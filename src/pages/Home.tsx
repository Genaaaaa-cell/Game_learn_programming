import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Settings,
  RadioTower,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Footer,
  IconButton,
  Modal,
  Preferences,
  Support,
} from "../components/ui/Controls";
import type { Options } from "../routes/AppRoutes";
export function Home(options: Options) {
  const [step, setStep] = useState<"support" | "intro" | "settings" | null>(
    null,
  );
  const navigate = useNavigate();
  const close = () => setStep(null);
  return (
    <main className="home">
      <header>
        <div className="station">
          <img src="/signal.svg" alt="" /> TRẠM NGHIÊN CỨU <b>/</b> 01
        </div>
        <IconButton tip="Cài đặt" onClick={() => setStep("settings")}>
          <Settings />
        </IconButton>
      </header>
      <section className="hero">
        <div className="eyebrow">
          <span className="bars" /> PHIÊU LƯU CÙNG PYTHON
        </div>
        <h1>
          LOST <span>SIGNAL</span>
        </h1>
        <p>
          Trạm nghiên cứu đã mất liên lạc. Hãy dùng Python để điều khiển robot
          và tìm ra chuyện gì đã xảy ra.
        </p>
        <Button className="primary start" onClick={() => setStep("support")}>
          <Play fill="currentColor" />
          Bắt đầu chơi
          <ArrowRight />
        </Button>
      </section>
      <Footer />
      {step === "settings" && <Preferences options={options} close={close} />}
      {step === "support" && (
        <Modal title="Chọn mức hỗ trợ" close={close}>
          <p>Bạn có thể thay đổi lựa chọn này trong phòng chơi.</p>
          <Support {...options} />
          <Button className="primary w-full" onClick={() => setStep("intro")}>
            Tiếp tục <ArrowRight />
          </Button>
        </Modal>
      )}
      {step === "intro" && (
        <Modal title="Tín hiệu bị mất" close={close}>
          <div className="intro">
            <RadioTower /> NHẬT KÝ TRẠM · 01
          </div>
          <p>
            Đèn trong trạm đã tắt. Giữa căn phòng đầu tiên, một viên pha lê vẫn
            phát sáng. Robot đang đợi lệnh của bạn.
          </p>
          <p>
            {import.meta.env.DEV
              ? "Dùng bảng Lệnh mẫu để điều khiển robot. Ô Python bên phải chỉ để soạn và xem trước code."
              : "Hãy thử chỉnh dòng Python bên phải. Đây là bản mô phỏng giao diện, robot chưa di chuyển."}
          </p>
          <div className="flex gap-3">
            <Button onClick={() => setStep("support")}>
              <ArrowLeft />
              Quay lại
            </Button>
            <Button
              className="primary flex-1"
              onClick={() => navigate("/play")}
            >
              Vào phòng <ArrowRight />
            </Button>
          </div>
        </Modal>
      )}
    </main>
  );
}
