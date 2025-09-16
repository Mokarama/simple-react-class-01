
export default function FriendCard({friend}) {
  return (
    <div className="border-2 border-blue-600 mb-5 py-20 rounded-2xl bg-gray-100 ">
        <h2 className="text-2xl font-semibold">Name: {friend.name}</h2>
        <p className="mt-2">Email:{friend.email} </p>
         <p className="text-gray-500 m-2">Descrption: {friend.body}</p>

    </div>
  )
}


