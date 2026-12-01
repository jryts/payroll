import React, { useState } from 'react'
import {
  TheContent,
  TheSidebar,
  TheFooter,
  TheHeader
} from './index'
import { Toasters2, Modals2 } from '../common';

const TheLayout = (props) => {
  const { pathname } = props.location;

  return (
    <div className="c-app c-default-layout">
      <TheSidebar />
      <div className="c-wrapper">
        <TheHeader />
        <div className="c-body">
          <TheContent />
          <Modals2 />
          <Toasters2 />
        </div>
        <TheFooter />
      </div>
    </div>
  )
}

export default TheLayout
