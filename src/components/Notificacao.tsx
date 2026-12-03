import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import "../styles/Notificacao.css";

export interface Notification {
  id: string | number;
  title: string; // ex.: "Inscrição efetivada"
  content: string; // ex.: "Vagas foram abertas no evento..."
  event: string; // ex.: "Hackathon IDEA"
  time: string; // ex.: "10:00" ou "há 2 h"
  read?: boolean;
  avatarUrl?: string;
}

interface NotificationPopupProps {
  open: boolean;
  notifications: Notification[];
  onClose: () => void;
  onItemClick?: (notification: Notification) => void;
  /** Ref do botão do sino: cliques nele não fecham o popup (evita abrir/fechar duplo) */
  anchorRef?: RefObject<HTMLElement | null>;
}

function DefaultAvatar() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6v1H4v-1z" />
    </svg>
  );
}

export default function NotificationPopup({
  open,
  notifications,
  onClose,
  onItemClick,
  anchorRef,
}: NotificationPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (popupRef.current?.contains(target)) return;
      if (anchorRef?.current?.contains(target)) return;
      onClose();
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  return (
    <div
      ref={popupRef}
      className="notif-popup"
      role="dialog"
      aria-label="Notificações"
    >
      <h3 className="notif-popup__title">Notificações</h3>

      {notifications.length === 0 ? (
        <p className="notif-popup__empty">Você não tem notificações.</p>
      ) : (
        <ul className="notif-popup__list">
          {notifications.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                className={`notif-item ${n.read ? "" : "notif-item--unread"}`}
                onClick={() => onItemClick?.(n)}
              >
                <div className="notif-item__body">
                  <div className="notif-item__header">
                    <strong className="notif-item__title">{n.title}</strong>
                    <span className="notif-item__time">{n.time}</span>
                  </div>
                  <p className="notif-item__text">
                    <strong>Conteúdo:</strong> {n.content}
                  </p>
                  <p className="notif-item__text">
                    <strong>Evento:</strong> {n.event}
                  </p>
                </div>

                <div className="notif-item__avatar">
                  {n.avatarUrl ? (
                    <img src={n.avatarUrl} alt="" />
                  ) : (
                    <DefaultAvatar />
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}