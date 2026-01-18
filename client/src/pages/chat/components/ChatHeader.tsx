import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {useChatStore} from "@/stores/useChatStore";

const ChatHeader = () => {
  const {selectedUser, onlineUsers} = useChatStore();

  if (!selectedUser) return null;

  return (
      <div className='p-4 border-b border-zinc-800'>
        <div className='flex items-center gap-3'>
          <Avatar>
            <AvatarImage src={selectedUser.imageUrl}/>
            <AvatarFallback>{selectedUser.firstName}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className='font-medium'>{selectedUser.firstName + " " + selectedUser.lastName}</h2>
            <p className='text-sm text-zinc-400'>
              {onlineUsers.has(selectedUser.id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>
      </div>
  );
};
export default ChatHeader;
