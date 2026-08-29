import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import {
  Megaphone,
  Send,
  Sparkles,
  Clock,
  CheckCircle2,
} from "lucide-react";

const initialAnnouncements = [
  {
    title: "Final submissions are now open",
    message: "Teams can submit their projects from the Submission portal.",
    time: "2 min ago",
    type: "Important",
  },
  {
    title: "Judging round has started",
    message: "Final-round judging is now underway. Please remain available.",
    time: "18 min ago",
    type: "Update",
  },
  {
    title: "Lunch break",
    message: "Lunch is available at the main cafeteria until 2:00 PM.",
    time: "1 hr ago",
    type: "General",
  },
];

export default function Announcements() {
  const [announcements, setAnnouncements] =
    useState(initialAnnouncements);

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [sent, setSent] = useState(false);

  const generateAnnouncement = async () => {
  if (!prompt.trim()) return;

  setGenerating(true);
  setMessage("");

  try {
    const ai = new GoogleGenAI({
      apiKey: import.meta.env.VITE_GEMINI_API_KEY,
    });

    const result = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Create a short event announcement.

User request:
${prompt}

Format:
Title: [short title]
Message: [2-3 sentence message]`,
    });

    const text = result.text || "";

    console.log("GEMINI RESPONSE:", text);

    // Extract title
    let generatedTitle = "Event Update";
    let generatedMessage = text;

    const titleIndex = text.toLowerCase().indexOf("title:");
    const messageIndex = text.toLowerCase().indexOf("message:");

    if (titleIndex !== -1) {
      const titleStart = titleIndex + 6;

      if (messageIndex !== -1) {
        generatedTitle = text
          .substring(titleStart, messageIndex)
          .replace(/\*/g, "")
          .trim();
      } else {
        generatedTitle = text
          .substring(titleStart)
          .replace(/\*/g, "")
          .trim();
      }
    }

    if (messageIndex !== -1) {
      generatedMessage = text
        .substring(messageIndex + 8)
        .replace(/\*/g, "")
        .trim();
    }

    setTitle(generatedTitle);
    setMessage(generatedMessage);

  } catch (error) {
    console.error("GEMINI ERROR:", error);
    setMessage("Gemini request failed. Check the browser console.");
  } finally {
    setGenerating(false);
  }
};

  const publishAnnouncement = () => {
    if (!title.trim() || !message.trim()) return;

    setAnnouncements((current) => [
      {
        title,
        message,
        time: "Just now",
        type: "Important",
      },
      ...current,
    ]);

    setTitle("");
    setMessage("");
    setPrompt("");
    setSent(true);

    setTimeout(() => setSent(false), 2500);
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">EVENT COMMUNICATION</p>
          <h2>Announcements</h2>
          <p className="welcome-description">
            Publish updates instantly to everyone at the event.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          LIVE FEED
        </div>
      </div>

      <div className="announcement-layout">
        {/* CREATE ANNOUNCEMENT */}

        <div className="panel create-announcement">
          <div className="panel-header">
            <div>
              <h3>Create announcement</h3>
              <p>Send an update to all participants</p>
            </div>

            <Megaphone size={18} />
          </div>

          <div className="ai-announcement-box">
            <div className="ai-announcement-title">
              <Sparkles size={14} />
              Generate with Gemini
            </div>

            <div className="ai-prompt-row">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Tell teams the deadline is in 30 minutes"
              />

              <button
                onClick={generateAnnouncement}
                disabled={generating}
              >
                <Sparkles size={14} />
                {generating ? "Writing..." : "Generate"}
              </button>
            </div>
          </div>

          <label>Title</label>

          <input
            className="announcement-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Announcement title"
          />

          <label>Message</label>

          <textarea
            className="announcement-textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your announcement..."
          />

          <button
            className="publish-button"
            onClick={publishAnnouncement}
          >
            <Send size={14} />
            Publish announcement
          </button>

          {sent && (
            <div className="announcement-success">
              <CheckCircle2 size={14} />
              Announcement published to all participants.
            </div>
          )}
        </div>

        {/* LIVE FEED */}

        <div className="panel live-announcement-panel">
          <div className="panel-header">
            <div>
              <h3>Live announcement feed</h3>
              <p>Visible to participants in real time</p>
            </div>

            <span className="announcement-count">
              {announcements.length}
            </span>
          </div>

          <div className="announcement-feed">
            {announcements.map((announcement, index) => (
              <div
                className="announcement-item"
                key={`${announcement.title}-${index}`}
              >
                <div className="announcement-icon">
                  <Megaphone size={14} />
                </div>

                <div className="announcement-content">
                  <div className="announcement-meta">
                    <span>{announcement.type}</span>
                    <Clock size={10} />
                    {announcement.time}
                  </div>

                  <strong>{announcement.title}</strong>

                  <p>{announcement.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}