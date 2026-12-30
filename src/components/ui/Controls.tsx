import {
  useLayoutEffect,
  useRef,
  type ReactNode,
  type ComponentProps,
} from "react";
import {
  X,
  Settings,
  LoaderCircle,
  Check,
  Lightbulb,
  Compass,
  Radio,
} from "lucide-react";
import type { Options } from "../../routes/AppRoutes";
export function Button({
  className = "",
  busy = false,
  disabled,
  children,
  ...rest
}: ComponentProps<"button"> & { busy?: boolean }) {
  return (
    <button
      type="button"
      {...rest}
      className={"btn " + className}
      aria-busy={busy}
      disabled={disabled || busy}
    >
      {busy ? (
        <>
          <LoaderCircle className="animate-spin" />
          Đang xử lý
        </>
      ) : (
        children
      )}
    </button>
  );
}
export function IconButton({
  tip,
  children,
  ...props
}: ComponentProps<"button"> & { tip: string }) {
  return (
    <Button {...props} aria-label={tip} className="iconBtn">
      {children}
      <span role="tooltip">{tip}</span>
    </Button>
  );
}
export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const el = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = el.current!;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);
  return (
    <dialog
      ref={el}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <h2>{title}</h2>
        <Button className="shrink-0" onClick={close}>
          <X aria-hidden="true" /> Đóng
        </Button>
      </div>
      {children}
    </dialog>
  );
}
export function Support({ assisted, setAssisted }: Options) {
  return (
    <div className="choices">
      {[true, false].map((auto) => (
        <Button
          key={String(auto)}
          aria-pressed={auto === assisted}
          onClick={() => setAssisted(auto)}
        >
          {auto ? <Lightbulb /> : <Compass />}
          <span>
            {auto ? "Gợi ý chủ động" : "Để tôi tự khám phá"}
            <small>
              {auto
                ? "Game sẽ gợi ý khi bạn kẹt cùng một chỗ hai lần."
                : "Chỉ nhận gợi ý khi bạn yêu cầu."}
            </small>
          </span>
          {auto === assisted && <Check />}
        </Button>
      ))}
    </div>
  );
}
export function Preferences({
  options,
  close,
  children,
}: {
  options: Options;
  close: () => void;
  children?: ReactNode;
}) {
  return (
    <Modal title="Cài đặt" close={close}>
      <label className="motion">
        <Settings />
        Giảm chuyển động
        <input
          type="checkbox"
          checked={options.reduced}
          onChange={(e) => options.setReduced(e.target.checked)}
        />
      </label>
      {children}
      <Button className="primary w-full" onClick={close}>
        Xong
      </Button>
    </Modal>
  );
}
export function Footer() {
  return (
    <footer>
      <span>
        <Radio /> HỆ THỐNG: ONLINE
      </span>
      <span>
        CHƯƠNG 01 <i /> TÍN HIỆU BỊ MẤT
      </span>
    </footer>
  );
}
