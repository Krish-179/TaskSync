import { useEffect, useRef, useState, useCallback } from "react";

/**
 * ADJUST if your API base URL env var has a different name — check your
 * auth.js or wherever the axios instance's baseURL is set.
 */
const WS_BASE_URL =
  import.meta.env.VITE_WS_URL ||
  (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000")
    .replace(/^http/, "ws")
    .replace(/\/api\/?$/, "");

/**
 * Opens (and keeps open) a WebSocket for a given contract's chat.
 * Reconnects with backoff on unexpected drops. Does NOT send chat
 * messages itself — sending happens over REST (sendMessage in auth.js);
 * this hook only receives real-time pushes (chat_message_event,
 * typing_event) and exposes a way to send typing pings.
 */
export function useChatSocket(contractId, { onMessage, onTyping } = {}) {
  const [connected, setConnected] = useState(false);
  const wsRef = useRef(null);
  const retryDelayRef = useRef(1000);
  const shouldReconnectRef = useRef(true);

  const connect = useCallback(() => {
    if (!contractId) return;

    const token =
      localStorage.getItem("tasksync_access_token") ||
      sessionStorage.getItem("tasksync_access_token");
    if (!token) {
      console.error("No access token found — cannot open chat socket.");
      return;
    }

    const ws = new WebSocket(
      `${WS_BASE_URL}/ws/chat/${contractId}/?token=${token}`,
    );
    wsRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
      retryDelayRef.current = 1000; // reset backoff on a clean connect
    };

    ws.onmessage = (event) => {
      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }

      if (data.type === "chat_message_event") {
        onMessage?.(data);
      } else if (data.type === "typing_event") {
        onTyping?.(data);
      } else if (data.error) {
        console.error("Chat socket error:", data.error);
      }
    };

    ws.onclose = (event) => {
      setConnected(false);
      wsRef.current = null;

      // 4001/4003 are our own auth/forbidden codes — don't retry those,
      // retrying with the same (bad) token/permissions will just loop.
      if (
        !shouldReconnectRef.current ||
        event.code === 4001 ||
        event.code === 4003
      ) {
        return;
      }

      const delay = Math.min(retryDelayRef.current, 15000);
      setTimeout(() => {
        if (shouldReconnectRef.current) connect();
      }, delay);
      retryDelayRef.current = Math.min(retryDelayRef.current * 2, 15000);
    };

    ws.onerror = () => {
      // onclose fires right after with the actual close code — no
      // separate handling needed here.
    };
  }, [contractId, onMessage, onTyping]);

  useEffect(() => {
    shouldReconnectRef.current = true;
    connect();

    return () => {
      shouldReconnectRef.current = false;
      wsRef.current?.close();
    };
  }, [connect]);

  const sendTyping = useCallback((isTyping) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({ type: "typing", is_typing: isTyping }),
      );
    }
  }, []);

  return { connected, sendTyping };
}
