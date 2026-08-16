import { useState, useEffect, useCallback, useRef } from "react";

import ConversationList from "../../components/chats/ConversationList";
import ChatHeader from "../../components/chats/ChatHeader";
import MessageBubble from "../../components/chats/MessageBubble";
import MessageInput from "../../components/chats/MessageInput";
import { AnimatePresence, motion } from "framer-motion";
import ChatMessagesLoader from "../../components/extras/ChatMessagesLoader";
import MessagesPageLoader from "../../components/extras/MessagesPageLoader";
import { useToast } from "../../context/ToastContext";

import {
  getConversations,
  getMessages,
  sendMessage,
  markMessagesRead,
  downloadAttachment,
} from "../../services/auth"; // adjust path if auth.js lives elsewhere
import { useChatSocket } from "../../helper/useChatSocket";
import getErrorMessage from "../../helper/getErrorMessage";
// TODO: import showToast from wherever it actually lives in this project —
// it's called below but was never imported in the version you pasted, so
// this file will throw a ReferenceError at runtime until that's fixed.

/**
 * Maps the backend's ConversationsListView response shape into what
 * ConversationList/ChatHeader expect. Backend returns:
 *   { conversation_id, contract_id, job_title, other_user, last_message,
 *     last_message_at, unread_count, contract_status }
 */
function mapConversation(raw) {
  return {
    id: raw.contract_id,
    conversationId: raw.conversation_id,
    contractId: raw.contract_id,
    jobTitle: raw.job_title,
    otherUser: raw.other_user,
    avatar: null,
    lastMessage: raw.last_message,
    lastMessageAt: raw.last_message_at
      ? new Date(raw.last_message_at).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "",
    unreadCount: raw.unread_count,
    contractStatus: raw.contract_status,
  };
}

/** Maps a single message from either list_messages (REST) or a
 * chat_message_event (WebSocket broadcast) into a common shape. */
function mapMessage(raw) {
  return {
    id: raw.id,
    senderId: raw.sender_id,
    text: raw.text,
    createdAt: raw.created_at,
    isRead: raw.is_read ?? false,
    // MessageBubble expects `size`, backend sends `size_bytes` — normalize here.
    attachments: (raw.attachments || []).map((a) => ({
      ...a,
      size: a.size_bytes,
    })),
  };
}

export default function Messages({ sidebar, role }) {
  const Sidebar = sidebar;
  const userString =
    localStorage.getItem("tasksync_user") ||
    sessionStorage.getItem("tasksync_user");

  const user = JSON.parse(userString);

  const currentUserId = user.id;
  const { showToast } = useToast();

  const [conversations, setConversations] = useState([]);
  const [conversationsLoading, setConversationsLoading] = useState(true);
  const [conversationsError, setConversationsError] = useState(null);

  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);

  const [messageText, setMessageText] = useState("");
  const [attachedFile, setAttachedFile] = useState(null);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef(null);

  // ---- Load conversation list on mount ----
  useEffect(() => {
    let cancelled = false;

    async function loadConversations() {
      setConversationsLoading(true);
      setConversationsError(null);
      try {
        const res = await getConversations();
        if (!cancelled) {
          setConversations(res.data.map(mapConversation));
        }
      } catch (error) {
        if (!cancelled) {
          const { title, message } = getErrorMessage(error);
          showToast("error", title, message);
          setConversationsError(message);
        }
      } finally {
        if (!cancelled) setConversationsLoading(false);
      }
    }

    loadConversations();
    return () => {
      cancelled = true;
    };
  }, []);

  // ---- Load message history whenever a conversation is selected ----
  useEffect(() => {
    if (!selectedConversation) {
      setMessages([]);
      return;
    }

    let cancelled = false;

    async function loadMessages() {
      setMessagesLoading(true);
      try {
        const res = await getMessages(selectedConversation.conversationId);
        if (!cancelled) {
          setMessages(res.data.map(mapMessage));
        }

        // Mark read + zero the badge immediately — the user is looking at
        // this conversation right now, don't wait for a full refetch.
        await markMessagesRead(selectedConversation.conversationId);
        if (!cancelled) {
          setConversations((prev) =>
            prev.map((c) =>
              c.conversationId === selectedConversation.conversationId
                ? { ...c, unreadCount: 0 }
                : c,
            ),
          );
        }
      } catch (error) {
        if (!cancelled) {
          const { title, message } = getErrorMessage(error);
          showToast("error", title, message);
        }
      } finally {
        if (!cancelled) setMessagesLoading(false);
      }
    }

    loadMessages();
    return () => {
      cancelled = true;
    };
  }, [selectedConversation]);

  // ---- Real-time: append incoming broadcasts, de-duped by id ----
  const handleIncomingMessage = useCallback(
    (data) => {
      setMessages((prev) => {
        if (prev.some((m) => m.id === data.id)) return prev; // already added optimistically
        return [...prev, mapMessage(data)];
      });

      // If this message isn't mine and I'm actively viewing this
      // conversation, mark it read immediately instead of waiting for the
      // next time I open/reopen the conversation.
      if (data.sender_id !== currentUserId && selectedConversation) {
        markMessagesRead(selectedConversation.conversationId).catch((error) => {
          const { title, message } = getErrorMessage(error);
          showToast("error", title, message);
        });
      }
    },
    [currentUserId, selectedConversation],
  );

  const { connected } = useChatSocket(selectedConversation?.contractId, {
    onMessage: handleIncomingMessage,
  });

  // ---- Auto-scroll to newest message ----
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const text = messageText.trim();
    if ((!text && !attachedFile) || !selectedConversation || sending) return;

    setSending(true);
    setMessageText("");
    const fileToSend = attachedFile;
    setAttachedFile(null);

    try {
      const formData = new FormData();
      if (text) formData.append("text", text);
      if (fileToSend) formData.append("files", fileToSend);

      const res = await sendMessage(
        selectedConversation.conversationId,
        formData,
      );

      // Optimistic add in case the WebSocket broadcast is delayed/missed —
      // handleIncomingMessage's de-dupe (by id) prevents a double entry
      // when the broadcast does arrive.
      setMessages((prev) => [
        ...prev,
        mapMessage({ ...res.data, sender_id: currentUserId, is_read: false }),
      ]);
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
      setMessageText(text); // restore so the user doesn't lose what they typed
      setAttachedFile(fileToSend); // restore the file selection too
    } finally {
      setSending(false);
    }
  };

  const handleAttachmentClick = async (file) => {
    try {
      const res = await downloadAttachment(file.id);
      window.open(res.data.url, "_blank", "noopener,noreferrer");
    } catch (error) {
      const { title, message } = getErrorMessage(error);
      showToast("error", title, message);
    }
  };

  return (
    <div className="min-h-screen bg-bone">
      <Sidebar active="messages" />
      <main className="p-5 pb-5 lg:ml-72 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="h-[calc(100vh-40px)] lg:h-[calc(100vh-64px)]"
        >
          <div className="grid h-full overflow-hidden bg-surface lg:rounded-3xl lg:border lg:border-border lg:grid-cols-[280px_1fr]">
            {/* Conversation List */}
            <div
              className={`border-r border-border ${
                selectedConversation ? "hidden lg:block" : "block"
              }`}
            >
              {conversationsLoading ? (
                <MessagesPageLoader />
              ) : conversationsError ? (
                <div className="p-4 text-sm text-error">
                  {conversationsError}
                </div>
              ) : (
                <ConversationList
                  conversations={conversations}
                  activeConversation={selectedConversation}
                  onSelect={setSelectedConversation}
                />
              )}
            </div>

            {/* Chat */}
            <div
              className={`flex h-full min-h-0 flex-col overflow-hidden ${
                selectedConversation ? "flex" : "hidden lg:flex"
              }`}
            >
              {selectedConversation ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedConversation.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    <ChatHeader
                      conversation={selectedConversation}
                      showBack
                      onBack={() => setSelectedConversation(null)}
                      // Optional: surface connection state somewhere in
                      // ChatHeader if you want a "reconnecting…" indicator
                      connected={connected}
                    />

                    <div className="flex-1 min-h-0 overflow-y-auto bg-bone p-3 sm:p-4 lg:p-5">
                      {messagesLoading ? (
                        <ChatMessagesLoader />
                      ) : (
                        <div className="space-y-4">
                          {messages.map((msg) => (
                            <MessageBubble
                              key={msg.id}
                              message={msg}
                              isOwn={msg.senderId === currentUserId}
                              onAttachmentClick={handleAttachmentClick}
                            />
                          ))}
                          <div ref={messagesEndRef} />
                        </div>
                      )}
                    </div>

                    <MessageInput
                      value={messageText}
                      onChange={setMessageText}
                      onSend={handleSend}
                      attachedFile={attachedFile}
                      onAttachedFileChange={setAttachedFile}
                      disabled={["completed", "cancelled"].includes(
                        selectedConversation.contractStatus,
                      )}
                    />
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="hidden h-full items-center justify-center lg:flex">
                  <div className="max-w-sm text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-bone">
                      💬
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold text-ink">
                      Select a Conversation
                    </h2>
                    <p className="mt-3 leading-7 text-textSecondary">
                      {role === "client"
                        ? "Choose an active contract from the left to communicate with your freelancer."
                        : "Choose an active contract from the left to communicate with your client."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
