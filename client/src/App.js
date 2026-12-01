import React from 'react';
import { Route, Switch, BrowserRouter, HashRouter } from 'react-router-dom';
import './scss/style.scss';
import { connect } from 'react-redux';

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
)

// Containers
const TheLayout = React.lazy(() => import('./containers/TheLayout'));

// Pages
const Login = React.lazy(() => import('./modules/login'));
const Page404 = React.lazy(() => import('./containers/page404/Page404'));

const Email = React.lazy(() => import('./modules/forgotpass/views'));
const Code = React.lazy(() => import('./modules/forgotpass/views/Code'));
const NewPass = React.lazy(() => import('./modules/forgotpass/views/NewPass'));

const App = (props) => {

  const { is_loggedin, logindata } = props.login;
  return (
    <BrowserRouter basename="/">
      {/* <HashRouter > */}
      <React.Suspense fallback={loading}>
        <Switch>
          <Route path="/email" name="Email Entry" render={props => <Email {...props} />} />
          <Route path="/code" name="Code Entry" render={props => <Code {...props} />} />
          <Route path="/newpass" name="Update Password" render={props => <NewPass {...props} />} />
          <Route exact path="/login" name="Login Page" render={props => <Login {...props} />} />
          <Route exact path="/404" name="Page 404" render={props => <Page404 {...props} />} />
          <Route path="/" name="Home" render={props => <TheLayout {...props} />} />
        </Switch>
      </React.Suspense>
      {/* </HashRouter> */}
    </BrowserRouter>
  );
}


const getState = (state) => {
  return {
    login: state.login
  }
}

export default connect(getState, null)(App);
