import './App.css'
import DebouncedSearch from './Section D — Coding Exercises/Debounced Search with URL/DebouncedSearch';
import SortableTable from './Section D — Coding Exercises/Sortable Table/SortableTable';
import Debugging from './Section E — Debugging Challenge/Debugging';


function App() {
  return(
    <>
      <section>
        <SortableTable/>
      </section>
      <section>
        <DebouncedSearch/>
      </section>
      <section>
        <h1>Section E — Debugging Challenge</h1>
        <Debugging/>
      </section>
    </>
  );
}

export default App
