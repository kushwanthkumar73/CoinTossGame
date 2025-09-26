import {Component} from 'react'
import './index.css'

const HEADS_IMG = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
const TAILS_IMG = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

class CoinToss extends Component {
  state = {
    image: HEADS_IMG,
    headsCount: 0,
    tailsCount: 0,
    totalCount: 0,
  }
  onTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)
    if (tossResult === 0) {
      this.setState(prevState => ({
        image: HEADS_IMG,
        headsCount: prevState.headsCount + 1,
        totalCount: prevState.totalCount + 1,
      }))
    } else {
      this.setState(prevState => ({
        image: TAILS_IMG,
        tailsCount: prevState.tailsCount + 1,
        totalCount: prevState.totalCount + 1,
      }))
    }
  }
  render() {
    const {image, headsCount, tailsCount, totalCount} = this.state
    return (
      <div className="app-container">
        <div className="coin-toss-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="sub-heading">Heads (or) Tails</p>

          <img src={image} alt="toss result" className="coin-image" />

          <button className="toss-button" onClick={this.onTossCoin}>
            Toss Coin
          </button>

          <div className="counts-container">
            <p>Total: {totalCount}</p>
            <p>Heads: {headsCount}</p>
            <p>Tails: {tailsCount}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
