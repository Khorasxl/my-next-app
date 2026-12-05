import LikeButton from '../../components/LikeButton';

interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

async function getUsers(): Promise<User[]> {
  'use cache';
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!res.ok) return [];
  return res.json();
}

export default async function UsersPage() {
  const users: User[] = await getUsers();

  return (
    <main className="p-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">Users</h1>
      <div className="grid grid-cols-1 gap-4 max-w-2xl">
        {users.map((user: User) => (
          <div
            key={user.id}
            className="p-4 bg-white rounded-lg border shadow-sm flex items-center justify-between gap-4"
          >
            <div>
              <h2 className="font-bold text-blue-800">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>
              <p className="text-gray-400 text-xs">{user.company.name}</p>
            </div>
            <LikeButton />
          </div>
        ))}
      </div>
    </main>
  );
}