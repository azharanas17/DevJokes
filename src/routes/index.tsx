import { createFileRoute } from "@tanstack/react-router"
import { getJokes } from "@/serverActions/jokesActions"
import { JokeForm } from "@/components/JokeForm"
import { JokesList } from "@/components/JokesList"

export const Route = createFileRoute('/')({
  loader: async () => {
    return getJokes()
  },
  component: App,
})

const App = () => {
  const jokes = Route.useLoaderData() || []

  return (
    <div className="p-4 flex flex-col">
      <h1 className="text-2xl">DevJokes</h1>
      <JokeForm/>
      <JokesList jokes={jokes} />
    </div>
  )
}