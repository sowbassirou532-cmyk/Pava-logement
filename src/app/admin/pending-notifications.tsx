"use client";

import { useEffect, useState } from "react";
import { Bell, BellRing } from "lucide-react";

type Props = {
  initialCount: number;
};

export default function PendingNotifications({ initialCount }: Props) {
  const [count, setCount] = useState(initialCount);
  const [browserPermission, setBrowserPermission] = useState<NotificationPermission | "unsupported">(
    typeof window !== "undefined" && "Notification" in window
      ? Notification.permission
      : "unsupported"
  );
  const [newAlert, setNewAlert] = useState(false);

  useEffect(() => {
    let previousCount = initialCount;

    const refreshCount = async () => {
      try {
        const response = await fetch("/api/admin/pending-count", {
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as { pendingCount?: number };
        const nextCount = Number(data.pendingCount || 0);
        setCount(nextCount);

        if (nextCount > previousCount) {
          setNewAlert(true);
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("PAVA Logement : nouvelle demande", {
              body: `${nextCount - previousCount} nouveau(x) logement(s) en attente de validation.`,
            });
          }
        }
        previousCount = nextCount;
      } catch {
        // Le tableau de bord reste utilisable si le contrôle périodique échoue.
      }
    };

    const interval = window.setInterval(refreshCount, 25000);
    void refreshCount();

    return () => window.clearInterval(interval);
  }, [initialCount]);

  async function enableBrowserNotifications() {
    if (!("Notification" in window)) {
      setBrowserPermission("unsupported");
      return;
    }
    const permission = await Notification.requestPermission();
    setBrowserPermission(permission);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href="#demandes-logements"
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-extrabold shadow-sm transition ${newAlert ? "border-orange-200 bg-orange-50 text-orange-700" : "border-teal-100 bg-teal-50 text-[#006b75]"}`}
        onClick={() => setNewAlert(false)}
      >
        {newAlert ? <BellRing size={15} /> : <Bell size={15} />}
        {count} à valider
        {newAlert ? " · nouvelle demande" : ""}
      </a>
      {browserPermission === "default" && (
        <button
          type="button"
          onClick={enableBrowserNotifications}
          className="rounded-full border bg-white px-3 py-2 text-[12px] font-bold text-slate-600 hover:bg-slate-50"
        >
          Activer les notifications navigateur
        </button>
      )}
      {browserPermission === "granted" && (
        <span className="text-[11px] font-semibold text-emerald-700">Alertes navigateur activées</span>
      )}
    </div>
  );
}
