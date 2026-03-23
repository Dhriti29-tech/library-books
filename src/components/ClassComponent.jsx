import React, { Component } from 'react'

export default class classcomponent extends Component {
  render() {
    return (
      <div>
        <h2>{this.props.name}-{this.props.course}</h2>
      </div>
    )
  }
}

