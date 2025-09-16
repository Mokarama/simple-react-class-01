import { use } from "react";
import FriendCard from "./FriendCard";

const Friends = ({friendspromise}) => {
    const friends =use(friendspromise);
    
    console.log(friends);
    return (
        <div>
            <h2 className="text-3xl font-bold my-5">Friends:{friends.length}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {
            friends.map(friend=><FriendCard friend={friend} key={friend.id}></FriendCard>)
        }
      </div>
        </div>
    );
};

export default Friends;