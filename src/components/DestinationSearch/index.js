import {Component} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

class DestinationSearch extends Component {
  state = {
    searchQuery: '',
  }

  handleSearchInputChange = event => {
    this.setState({searchQuery: event.target.value})
  }

  render() {
    const {searchQuery} = this.state
    const {destinationsList} = this.props

    const filteredDestinations = destinationsList.filter(destination =>
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    return (
      <div className="app-container">
        <h1 className="page-heading">Destination Search</h1>
        <div className="search-container">
          <input
            type="search"
            className="search-input"
            placeholder="Search"
            value={searchQuery}
            onChange={this.handleSearchInputChange}
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            alt="search icon"
            className="search-icon"
          />
        </div>

        <ul className="destinations-list">
          {filteredDestinations.map(destination => (
            <DestinationItem key={destination.id} item={destination} />
          ))}
        </ul>
      </div>
    )
  }
}

export default DestinationSearch
