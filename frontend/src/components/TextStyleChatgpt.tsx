import ChatBubble from "./hooks/ChatBubble";
import TypingText from "./hooks/TypingText";

export default function TextStyleChatGPT() {
  const message = `
Here the evolution of dressing clothes.
You can use our website to design your style by uploading your picture.

Before buying, you can preview how clothes fit on you through a generated video.

We work only with British companies and reduce CO₂ impact by producing on request.
`;

  return (
    <div className="flex justify-center mt-6 px-4">
      <ChatBubble>
        <TypingText text={message} />
      </ChatBubble>
    </div>
  );
}
