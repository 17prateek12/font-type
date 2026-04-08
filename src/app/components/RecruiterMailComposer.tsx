"use client"; 
import { useMemo, useState } from "react";

export default function RecruiterMailComposer() {
  const fontOptions = {
    "System Preferred": '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, "Oxygen Sans", Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Lucida Grande", Helvetica, Arial, sans-serif',
    Inter: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    Roboto: 'Roboto, Arial, sans-serif',
    Arial: 'Arial, Helvetica, sans-serif',
    Monospace: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  } as const;

  const [selectedFont, setSelectedFont] = useState<keyof typeof fontOptions>("System Preferred");
  const [subject, setSubject] = useState("Application for Frontend Engineer Role");
  const [content, setContent] = useState(`Hi {{name}},

I came across your opening and would love to apply. I enjoy building scalable frontend systems, polished dashboards, and product-focused UI experiences.

Sharing a few UI concepts and hiring assignments that highlight my design systems thinking, responsiveness, and component architecture skills.

Would love to connect.

Best,
Your Name`);

  const sharedStyle = useMemo(
    () => ({
      fontFamily: fontOptions[selectedFont],
      fontSize: "14px",
      lineHeight: "21px",
      fontWeight: 400,
      fontStyle: "normal",
      color: "rgb(0, 0, 0)",
    }),
    [selectedFont]
  );

  return (
    <div className="min-h-screen bg-white text-black p-6 md:p-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl border shadow-sm p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">Universal Text Composer</h1>
            <p className="text-sm text-gray-600 mt-1">
              Type anything, switch fonts, and preview in your preferred system style.
            </p>
          </div>

          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">System Preset Font</label>
              <select
                value={selectedFont}
                onChange={(e) => setSelectedFont(e.target.value as keyof typeof fontOptions)}
                className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2"
                style={sharedStyle}
              >
                {Object.keys(fontOptions).map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Subject / Title</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2"
                style={sharedStyle}
                placeholder="Type heading..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Write Anything</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={18}
                className="w-full rounded-2xl border px-4 py-3 resize-none outline-none focus:ring-2"
                style={sharedStyle}
                placeholder="Start typing your email, notes, recruiter message, UI copy..."
              />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border shadow-sm p-6 bg-gray-50">
          <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
          <div className="rounded-2xl border bg-white p-5 min-h-[560px]">
            <div className="mb-4 font-medium" style={sharedStyle}>{subject}</div>
            <div className="whitespace-pre-wrap" style={sharedStyle}>{content}</div>
          </div>
        </section>
      </div>
    </div>
  );
}
