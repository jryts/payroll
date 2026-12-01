import React, { Component } from "react";
import Swal from "sweetalert2";
import CIcon from '@coreui/icons-react';
import {
    CButton
} from '@coreui/react'

const AlertWarning = (props) => {

    const { icon,btncolor,btnprops, ...restOfProps } = props;
    const HandleClick = () => {
        Swal.fire({
            ...restOfProps,
            
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            onOpen: () => {
                // code
            }
        }).then((result) => {
            if (result.value) {
                props.clickMethod();
            }
        });
    }
    return (
        <CButton variant="outline" color={btncolor.color} {...btnprops} size="sm" onClick={HandleClick}>
            {icon !== null ? icon : props.btntitle}
        </CButton>
    );
}


export default AlertWarning;