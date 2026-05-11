import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import Treatments from './views/treatments'
import Book from './views/book'
import CosmeticConsultation from './views/cosmetic-consultation'
import Home from './views/home'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route component={Treatments} path="**" />
        <Route component={Book} exact path="/book" />
        <Route
          component={CosmeticConsultation}
          exact
          path="/cosmetic-consultation"
        />
        <Route component={Home} exact path="/" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
