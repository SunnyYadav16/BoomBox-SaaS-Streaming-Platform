import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {useChatStore} from "@/stores/useChatStore";
import {Send} from "lucide-react";
import {useState} from "react";
import {useUser} from "@/providers/useUser.tsx";

const MessageInput = () => {
  const [newMessage, setNewMessage] = useState("");
  const {user} = useUser();
  const {selectedUser, sendMessage} = useChatStore();

  const handleSend = () => {
    if (!selectedUser || !user || !newMessage) return;
    sendMessage(selectedUser.id, user.id, newMessage.trim());
    setNewMessage("");
  };

  return (
      <div className='p-4 mt-auto border-t border-zinc-800'>
        <div className='flex items-center gap-2'>
          <div className='flex-1'>
            <Input
                placeholder='Type a message'
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className='bg-zinc-800 border-none w-full'
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
          </div>

          <Button
              size={"icon"}
              onClick={handleSend}
              disabled={!newMessage.trim()}
              className='flex-shrink-0 self-center'
          >
            <Send className='size-4'/>
          </Button>
        </div>
      </div>
  );
};
export default MessageInput;
