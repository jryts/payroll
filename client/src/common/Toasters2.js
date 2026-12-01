import React, { useState } from 'react'
import {
    CToast,
    CToastBody,
    CToastHeader,
    CToaster,
} from '@coreui/react';
import {connect } from 'react-redux';

const Toasters2 = (props) => {
    const {Toaster} = props;
    return (
        <>
            <CToaster 
              position={Toaster.position}
              key={new Date().getSeconds()}
              >
                <CToast
                    show={Toaster.toaster}
                    fade={Toaster.fade}
                    key={new Date().getSeconds()}
                    autohide={Toaster.autohide && Toaster.autohideValue}
                >
                    <CToastHeader closeButton={Toaster.closeButton} style={{backgroundColor:Toaster.bgColor,color:"#fff"}}>
                        {Toaster.title}
                        </CToastHeader>
                    <CToastBody>
                       {Toaster.msg}
                    </CToastBody>
                </CToast>
            </CToaster>

  
        </>
    )
}


const getStates = (state)=>{
    return {
        Toaster: state.common.Toaster
    }
 }
 
 export default connect(getStates,null)(Toasters2);
