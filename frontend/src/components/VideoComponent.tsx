export default function VideoComponent() {
  return (
    <video
      src="assets/video/videoai.mp4"
      autoPlay
      loop
      muted
      playsInline
      className="rounded-xl shadow-xl h-[60vh] w-auto object-cover"
    />
  );
}
