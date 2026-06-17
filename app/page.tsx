"use client";

import { useState } from "react";
import QRCode from "react-qr-code";

export default function Home() {
  const [text, setText] = useState("");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100 text-black">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4 text-black">QR Code Generator</h1>

        <input
          type="text"
          placeholder="Enter URL or Text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        {text && (
          <div className="bg-white p-4 inline-block">
            <QRCode value={text} size={200} />
          </div>
        )}

        <div className="mt-6 text-black">
          <p className="font-semibold">Ayush Raj</p>
          <p>raj.ayush90758507@gmail.com</p>
        </div>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          className="inline-block mt-4 bg-black text-white px-4 py-2 rounded-lg"
        >
          Built for Digital Heroes
        </a>
      </div>
    </main>
  );
}