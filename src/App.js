import './App.css';
import { Component } from 'react';

import CardList from './components/card-list/card-list.component';

class App extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      monsters: [],
      searchField: ''
    };
  }
  
  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => this.setState(() => {
      return {monsters: users}
    }
  ));
}

onSearchChange = (event) => {
  const searchField = event.target.value.toLocaleLowerCase();
  this.setState(() => {
    return {searchField}
  });
}

render() {
  
  console.log('render from App.js');

  const { monsters, searchField } = this.state;
  const { onSearchChange } = this;
  
  const filteredMonsters = monsters.filter(monster => monster.name.toLocaleLowerCase().includes(searchField));
  return (
    <div className="App">
    <input className="search" type='search' placeholder='search monsters' onChange={onSearchChange} />
    {/* {
      filteredMonsters.map(monster => {
        return <h1 key={monster.id}>{monster.name}</h1>
      })
      } */}
      <CardList monsters={filteredMonsters} />
      </div>
    );
  }
}

export default App;
