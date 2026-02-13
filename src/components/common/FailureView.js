// src/components/common/FailureView.js
import './index.css' // Import the CSS file

const FailureView = ({onRetry}) => (
  <div className="failure-view-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
      alt="failure view"
      className="failure-img"
    />
    <h1 className="failure-heading">Oops! Something Went Wrong</h1>
    <p className="failure-description">
      We are having some trouble to complete your request. Please try again.
    </p>
    <button type="button" className="retry-button" onClick={onRetry}>
      Retry
    </button>
  </div>
)

export default FailureView

/*
const FailureView = ({onRetry}) => (
  <div>
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view.png"
      alt="failure view"
    />
    <p>Something went wrong. Please try again</p>
    <button type="button" onClick={onRetry}>
      Try again
    </button>
  </div>
)

export default FailureView
*/
