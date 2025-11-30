export default function UserList({users, onDelete, onEdit}) {
    if (!users || users.length === 0) {
        return null;
    }

    return (
        <ul className="list-disc list-inside space-y-1 w-full">
            {users.map((user, index) => (
                <li key={index} className="mb-2 flex justify-between items-center bg-yellow-500 p-2 rounded">
                    
                    <div className="text-violet-100 flex flex-col">
                        <span className="font-bold">{user.name}</span>
                        <span className="text-violet-400 text-xs">{user.position}</span>
                    </div>

                    <div className="flex gap-2">
                        <button 
                            onClick={() => onEdit(index)}
                            className="text-xs bg-yellow-600 hover:bg-yellow-700 text-white px-2 py-1 rounded">Edit</button>
                        <button 
                            onClick={() => onDelete(index)}
                            className="text-xs bg-violet-600 hover:bg-violet-700 text-white px-2 py-1 rounded">Del</button>
                    </div>
                </li>
            ))}
        </ul>
    );
}