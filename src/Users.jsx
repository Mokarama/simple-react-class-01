import { use } from "react";


const Users = ({fetchUsers}) => {
    const users=use(fetchUsers);
    // console.log(users);
    return (
        <div className="border border-orange-500 p-10 mb-6">
            <h3 className="text-2xl bold">Users:{users.users.length}</h3>
            <p>{users.firstName}</p>
            
        </div>
    );
};

export default Users;