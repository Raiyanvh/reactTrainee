import SharedCartCounter from "./Exercise1 Shared Cart Counter/SharedCartCounter"
import ListOperations from "./Exercise2 Immutable List Operations/ListOperations"
import PersistentNotes from "./Exercise3 Persistent Notes/PersistentNotes"
import DebuggingChallenge from "./Section E Debugging Challenge/DebuggingChallenge"

function AllExercise() {
  return (
    <div>
      <h1 className="text-center">Section D — Coding Exercises (15 Marks)</h1>
      <SharedCartCounter/>
      <ListOperations/>
      <PersistentNotes/>
      <DebuggingChallenge/>
    </div>
  )
}

export default AllExercise