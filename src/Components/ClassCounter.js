import React, { Component } from 'react';

class ClassCounter extends Component {
    constructor() {
        super();
        this.state = {
            count: 0
        };
    }
    
    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };

    decrement = () => {
        if (this.state.count > 0) {
            this.setState({ count: this.state.count - 1 });
        }
    };

    render() {
        return (
            <div className="counter-box">
                <h2>Class Component</h2>
                <div className="counter-display">{this.state.count}</div>
                <button onClick={this.decrement}>-</button>
                <button onClick={this.increment}>+</button>
            </div>
        );
    }
}

export default ClassCounter;