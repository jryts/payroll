import React,{useState,useEffect} from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow
} from '@coreui/react'
import Account from '../components/Account';


const MyAccount = () => {
  return (
    <>
      <CRow>
        <CCol xs="12" lg="12">
          <CCard>
            <CCardBody>
                <Account/>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}


export default MyAccount;
