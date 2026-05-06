import { useEffect } from "react";
import { useState } from "react";

const initialTasks = [
  'Fare la spesa',
  'Pulire casa',
  'Fare il bucato',
  'Organizzare un piano malvagio',
  'Rubare i biscotti della nonna',
  'Spargere polvere magica',
  'Inventare un nuovo travestimento',
  'Costruire un laboratorio segreto',
  'Catturare il gatto del vicino',
  'Mandare un messaggio criptico',
  'Sabotare la festa di compleanno',
  'Preparare una trappola',
  'Creare un esercito di robot',
  'Scrivere un diario segreto',
  'Riparare la Batmobile',
  'Scegliere un nome da supercattivo',
  'Sfidare un eroe in un duello',
  'Spargere zanzare volanti',
  'Raccogliere pozioni oscure',
  'Cercare il mantello invisibile',
  'Allenare il drago personale',
  'Lanciare un incantesimo notturno',
];

function App() {

  console.log('App render');
  

  const [newTask, setNewTask] = useState('');
  const [taskList, setTaskList] = useState(initialTasks);
  const [search, setSearch] = useState('');

  const [taskListFiltered, setTaskListFiltered] = useState(taskList);
  useEffect(() => {
    console.log('setup function: ' + search);

    const taskFiltered = taskList.filter(task => {
      return task.includes(search);
    });

    setTaskListFiltered(taskFiltered);

  }, [search, taskList]);

  /*
  const taskListFiltered = taskList.filter(task => {
    return task.includes(search);
  });
  */
  

  const changeInputHandler = (event) => {
    const target = event.target;
    const targetName = target.name;
    const targetValue = target.value;

    if (targetName === 'newTask') {
      setNewTask(targetValue);
    } else if (targetName === 'search') {
      setSearch(targetValue);
    }
  };

  const addTaskHandler = (event) => {
    event.preventDefault();
    const newtaskList = [...taskList, newTask];
    setTaskList(newtaskList);
    setNewTask('');
  };

  return (
    <div className="container">
      {JSON.stringify(newTask)}
      {JSON.stringify(search)}
      <hr />
      {JSON.stringify(taskList)}
      <hr />
      {/* Form inserimento task */}
      <form onSubmit={addTaskHandler}>
        <h1>Aggiungi un Task</h1>
        <input type="text" value={newTask} onChange={changeInputHandler} name="newTask" />
        <button type="submit">Aggiungi Task</button>
      </form>

      {/* Form filtraggio task */}
      <div>
        <h1>Filtra Task</h1>
        <input type="text" value={search} onChange={changeInputHandler} name="search"/>
      </div>


      {/* Visualizzazione task */}
      <ul>
        {taskListFiltered.map((task, index) => { // Cattivo sviluppatore XD
          return <li key={index}>{task}</li>
        })}
      </ul>
    </div>
  );
}
export default App;
