import './index.css'

const DestinationItem = props => {
  const {item} = props
  const {imgUrl, name} = item

  return (
    <li className="destination-list-item">
      <img src={imgUrl} alt={name} className="destination-image" />
      <p className="destination-name">{name}</p>
    </li>
  )
}

export default DestinationItem
