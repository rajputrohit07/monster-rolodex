import './App.css';
import { Component } from 'react';

class App extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      monsters: [],
      searchField: ''
    };
    console.log('constructor');
  }
  
  componentDidMount() {
    console.log('componentDidMount');
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => this.setState(() => {
      return {monsters: users}
    },
    () => {       
      console.log(this.state);
    }
  ));
}

onSearchChange = (event) => {
  console.log('filterMonsters');
  const searchField = event.target.value.toLocaleLowerCase();
  this.setState(() => {
    return {searchField}
  });
}

render() {

  const { monsters, searchField } = this.state;
  const { onSearchChange } = this;

  const filteredMonsters = monsters.filter(monster => monster.name.toLocaleLowerCase().includes(searchField));
  console.log('render');
  return (
    <div className="App">
    <input className="search" type='search' placeholder='search monsters' onChange={onSearchChange} />
    {
      filteredMonsters.map(monster => {
        return <h1 key={monster.id}>{monster.name}</h1>
      })
    }
    </div>
  );
}
}

export default App;
