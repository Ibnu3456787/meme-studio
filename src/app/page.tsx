"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import html2canvas from "html2canvas";

export default function Home() {
  const [topText, setTopText] = useState("FATHER");
  const [bottomText, setBottomText] = useState("CRYPTO");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const memeRef = useRef<HTMLDivElement>(null);

  // Style settings
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(32);

  // Drag positions
  const [topTextPos, setTopTextPos] = useState({ x: 100, y: 20 });
  const [bottomTextPos, setBottomTextPos] = useState({ x: 100, y: 300 });

  // Track dragging text
  const [activeDrag, setActiveDrag] = useState<"top" | "bottom" | null>(null);

  // Templates
  const templates = [
    { name: "Drake Hotline Bling", url: "https://i.imgflip.com/30b1gx.jpg" },
    { name: "Distracted Boyfriend", url: "https://i.imgflip.com/1ur9b0.jpg" },
    { name: "Two Buttons", url: "https://i.imgflip.com/1g8my4.jpg" },
    { name: "Change My Mind", url: "https://i.imgflip.com/24y43o.jpg" },
  ];

  // Upload
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Drag & Drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Download Meme
  const downloadMeme = async () => {
    if (!memeRef.current) return;
    const canvas = await html2canvas(memeRef.current);
    const link = document.createElement("a");
    link.download = "meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const currentImage = uploadedImage || imageUrl;

  // Mouse drag handler
  const handleMouseDown = (type: "top" | "bottom") => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveDrag(type);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!activeDrag) return;
    const rect = memeRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeDrag === "top") setTopTextPos({ x, y });
    if (activeDrag === "bottom") setBottomTextPos({ x, y });
  };

  const handleMouseUp = () => setActiveDrag(null);

  return (
    <main
      className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <h1 className="text-4xl font-bold mb-6 text-center">
        Father Meme 🎭 <br />
        <span className="text-blue-400">by Father Crypto</span>
      </h1>

      {/* Upload & Drag Drop */}
      <div
        className={`w-full max-w-xl p-6 border-2 border-dashed rounded-lg mb-4 text-center cursor-pointer ${
          dragging ? "border-blue-400 bg-gray-800" : "border-gray-600"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          id="upload"
          onChange={handleUpload}
        />
        <label htmlFor="upload" className="cursor-pointer text-gray-300">
          {uploadedImage ? "✅ Image uploaded!" : "📂 Click or Drag & Drop image here"}
        </label>
      </div>

      {/* URL Input */}
      <input
        type="text"
        placeholder="Or paste image URL..."
        className="w-full max-w-xl p-2 mb-4 rounded bg-gray-800 border border-gray-700"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      {/* Template Gallery */}
      <div className="w-full max-w-xl mb-6">
        <h2 className="text-xl font-bold mb-2">Choose a Template</h2>
        <div className="grid grid-cols-2 gap-4">
          {templates.map((t, i) => (
            <div
              key={i}
              className="cursor-pointer hover:opacity-80"
              onClick={() => {
                setUploadedImage(null);
                setImageUrl(t.url);
              }}
            >
              <Image
                src={t.url}
                alt={t.name}
                width={200}
                height={150}
                className="rounded-lg"
              />
              <p className="text-center text-sm mt-1">{t.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Text Input */}
      <div className="w-full max-w-xl space-y-4 mb-6">
        <input
          type="text"
          placeholder="Top Text..."
          className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
        />
        <input
          type="text"
          placeholder="Bottom Text..."
          className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
        />
      </div>

      {/* Text Style Controls */}
      <div className="w-full max-w-xl flex items-center justify-between mb-6">
        <div>
          <label className="mr-2">Text Color:</label>
          <input
            type="color"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
          />
        </div>
        <div>
          <label className="mr-2">Font Size:</label>
          <input
            type="number"
            min="16"
            max="72"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-20 text-black p-1 rounded"
          />{" "}
          px
        </div>
      </div>

      {/* Meme Preview */}
      <div
        ref={memeRef}
        className="relative w-full max-w-xl aspect-square bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center"
      >
        {currentImage ? (
          <Image src={currentImage} alt="Meme" fill className="object-cover" />
        ) : (
          <span className="text-gray-500">Upload, paste URL, or pick template 👆</span>
        )}

        {/* Draggable Top Text */}
        {topText && (
          <p
            onMouseDown={handleMouseDown("top")}
            className="absolute font-extrabold drop-shadow-lg uppercase cursor-move select-none"
            style={{
              left: topTextPos.x,
              top: topTextPos.y,
              fontSize: `${fontSize}px`,
              color: textColor,
              transform: "translate(-50%, -50%)",
            }}
          >
            {topText}
          </p>
        )}

        {/* Draggable Bottom Text */}
        {bottomText && (
          <p
            onMouseDown={handleMouseDown("bottom")}
            className="absolute font-extrabold drop-shadow-lg uppercase cursor-move select-none"
            style={{
              left: bottomTextPos.x,
              top: bottomTextPos.y,
              fontSize: `${fontSize}px`,
              color: textColor,
              transform: "translate(-50%, -50%)",
            }}
          >
            {bottomText}
          </p>
        )}
      </div>

      {/* Download Button */}
      <button
        onClick={downloadMeme}
        className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg font-bold"
      >
        ⬇️ Download Meme
      </button>
    </main>
  );
}
