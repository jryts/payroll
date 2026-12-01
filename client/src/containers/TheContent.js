import React, { Suspense } from 'react'
import {
  Redirect,
  Route,
  Switch
} from 'react-router-dom'
import { CContainer, CFade } from '@coreui/react';
import { connect, useSelector } from 'react-redux'

// routes config
import routes from '../routes'
import empRoutes from '../empRoutes'

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
)

const TheContent = (props) => {
  const { is_loggedin } = props.login;
  const { logindata } = useSelector(state => state.login)

  const _routes = (logindata.departmentName==="Hrd" || logindata.departmentName==="HRD" || logindata.departmentName==="hrd")
                      ? routes : empRoutes

  const bg = require('../assets/homepagepictures/bg.jpg');
  const bgStyle = {
    // width: '100%',
    // height: 'cover',
    backgroundImage: `url(${bg})`,
    backgroundSize: 'cover' 
  };

  if (is_loggedin) {
    return (
      <main className="c-main" style={bgStyle} >
        <CContainer fluid>
          <Suspense fallback={loading}>
            <Switch>
              {_routes.map((route, idx) => {
                return route.component && (
                  <Route
                    key={idx}
                    path={route.path}
                    exact={route.exact}
                    name={route.name}
                    render={props => is_loggedin ? (
                      <CFade>
                        <route.component {...props} />
                      </CFade>
                    ) : <Redirect to="/login" />} />
                )
              })}
              <Redirect from="/" to="/dashboard" />
            </Switch>
          </Suspense>
        </CContainer>
      </main>
    )
  } else {
    return <Redirect to="/login" />
  }
}

const getState = (state) => {
  return {
    login: state.login
  }
}

export default connect(getState, null)(React.memo(TheContent));

