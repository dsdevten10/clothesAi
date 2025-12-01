import VideoComponent from "../VideoComponent";
import TextStyleChatgpt from "../TextStyleChatgpt";
export default function MainComp() {
  return (
    <div className="mt-40 text-black px-8">
      <h1 className="text-4xl font-bold text-center mb-14 italic black">
        THE FUTURE OF CLOTHING
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12">

        {/* LEFT: VIDEO */}
        <div className="w-full md:w-1/2 flex justify-center">
          <VideoComponent />
        </div>

        {/* RIGHT: TEXT */}
        <div className="w-full md:w-1/2">
          <TextStyleChatgpt />
        </div>
      </div>
    </div>
  );
}
