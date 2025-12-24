import UsersComponent from '../components/UsersComponent';

export default function UsersPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-zinc-50 py-12 px-4 dark:bg-black">
      <div className="w-full max-w-2xl">
        <h1 className="mb-8 text-4xl font-bold text-black dark:text-white">
          User Management
        </h1>
        <UsersComponent />
      </div>
    </main>
  );
}