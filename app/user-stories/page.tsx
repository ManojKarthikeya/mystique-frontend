export default function UserStoriesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-4">User Stories</h1>
      {/* Add user stories form here */}
      <form className="flex flex-col gap-4 w-full max-w-2xl">
        <textarea
          name="userStories"
          placeholder="As a user, I want to..."
          className="border rounded px-3 py-2 min-h-[120px]"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Next</button>
      </form>
    </main>
  );
}
